# Worked example — shows the tag convention and the coverage types.
# Derived from docs/tickets/DS-02-2.md (acceptance criteria + story Gherkin). Derive, never invent.

@module-DS-02 @ticket-DS-02-2 @US-DS-02-2
Feature: Parse and validate patient CSV data
  As the system, I read the uploaded CSV row by row, keep usable patient data,
  skip bad rows safely, and explain what happened.

  Background:
    Given an authenticated user with upload access
    And an uploaded CSV file linked to an upload_id

  @positive @FR-006
  Scenario: Required fields extracted per row
    Given a valid CSV with patient name, phone, procedure code and fee
    When the system parses the file
    Then every row yields those four required fields
    And the upload status becomes "parsed"

  @positive @edge @FR-006
  Scenario: Optional fields absent are treated as unavailable
    Given a CSV without the no-show-history column
    When the system parses the file
    Then records parse successfully with no-show history set to none

  @positive @edge @FR-007
  Scenario Outline: Flexible column mapping across PMS exports
    Given a CSV whose name column header is "<header>"
    When the system parses the file
    Then it maps "<header>" to patient_name without failing
    Examples:
      | header       |
      | Patient Name |
      | patient_name |
      | Name         |

  @negative @validation @FR-006
  Scenario: Rows missing a required field are skipped and counted
    Given a CSV where 3 rows have no phone number
    When parsing finishes
    Then those 3 rows are skipped
    And the user is notified "3 rows were skipped due to missing required data (patient name, phone number, procedure code, or fee)."

  @negative @FR-006
  Scenario: Empty or header-only file is rejected before processing
    Given a CSV with headers but no data rows
    When the upload is processed
    Then the file is rejected with "The uploaded file contains no valid patient data."
    And no row parsing is attempted

  @negative @validation
  Scenario: Malformed CSV is rejected with a clear message
    Given a corrupt or invalid-encoding CSV
    When the system attempts to read it
    Then it is rejected with "The file could not be read. Please ensure it is a valid CSV file."

  @security @validation @FR-006
  Scenario Outline: Formula-injection cells are neutralised
    Given a cell value beginning with "<char>"
    When the system parses the row
    Then the leading "<char>" is stripped before the value is stored
    Examples:
      | char |
      | =    |
      | +    |
      | -    |
      | @    |

  @permission @role
  Scenario: Staff cannot read another user's upload status
    Given a staff user requests GET /api/v1/uploads/{id}/status for an upload they do not own
    When the request is processed
    Then the response status is 404
    And no upload data is returned

  @regression @FR-006
  Scenario: A corrected re-upload of a previously failed file parses cleanly
    Given a file that previously failed with missing required fields
    And the missing fields have been corrected
    When the corrected file is uploaded and parsed
    Then all rows are valid and the upload status becomes "parsed"
