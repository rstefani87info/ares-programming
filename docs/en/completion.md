# Completion Plan @ares/programming
> Updated: 2026-05-15

## Current Status

- package.json: ESM compatibility wrapper with `exports`
- test script: real Node smoke test
- test files: present in `test/compat.test.js`
- docs: main EN/IT docs updated
- scope: legacy entrypoints that re-export the merged `@ares/scd/programming.js` API

## Completed In This Pass

- Migrated the useful implementation into `@ares/scd/programming.js`.
- Replaced legacy module files with compatibility re-exports.
- Preserved legacy subpaths for flow, object-oriented, function-oriented, declaration-oriented, type, Git, GitFlow, and ECMA driver imports.
- Removed obsolete empty code.
- Added a compatibility smoke test.

## Remaining Work

### High Priority

- Decide formal deprecation policy and timing, if the package should eventually disappear.
- Keep compatibility tests aligned with every public subpath that existing users may import.

### Medium Priority

- Add release notes describing the migration path to `@ares/scd`.
- Consider warning documentation if new APIs are added only to `@ares/scd`.

### Low Priority

- Remove stale repository metadata only if the package is no longer published independently.

## References

- Main doc EN: ./programming.md
- Main doc IT: ../it/programming.md
- Ticket: ../../tickets/20260506-1052.md
