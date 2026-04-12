# Base64 Package Instructions

This repository stores the deployment bundle as Base64 text so pull requests can be created without binary-file restrictions.

## File
- `homeimprovement-bid-dreamhost-php84.zip.base64.txt`

## Decode back into ZIP
From the repository root:

```bash
base64 -d dist/homeimprovement-bid-dreamhost-php84.zip.base64.txt > dist/homeimprovement-bid-dreamhost-php84.zip
```

## Verify output
```bash
ls -lh dist/homeimprovement-bid-dreamhost-php84.zip
```
