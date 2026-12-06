# Issue forms

The issue chooser offers the Coffee Client bug report form, an ideas and
suggestions form, and a wiki link.
The README links directly to `.github/ISSUE_TEMPLATE/issue.yml` through GitHub's
new issue page.

Omit optional YAML string fields when they have no value. GitHub rejects empty
strings such as `title: ""`, even when the YAML parses and formatting checks pass.
See [GitHub's form validation documentation](https://docs.github.com/en/communities/using-templates-to-encourage-useful-issues-and-pull-requests/common-validation-errors-when-creating-issue-forms#key-must-be-a-string).

Blank issues are disabled for contributors. GitHub still shows a maintainer-only
blank issue option to people with write access or above.

## Labels

Bug reports receive `Bug`; suggestions receive `Idea`. The repository uses
12 labels in total:

- Report types: `Bug`, `Idea`, `Question`.
- Progress: `Needs details`, `Confirmed`, `Planned`, `In progress`, `Ready for release`.
- Outcomes: `Duplicate`, `Not planned`, `Working as intended`.
- Contributions: `Help wanted`.

Use the relevant outcome when closing an issue. Remove outdated progress labels
as work moves forward.
