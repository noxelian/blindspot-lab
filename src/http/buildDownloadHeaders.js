export function buildDownloadHeaders(filename) {
  return {
    "content-type": "text/csv",
    "content-disposition": `attachment; filename="${filename}"`,
  };
}
