export function formatDateTime(dt: Date) {
    let dtFormatted: string = dt.toLocaleString();
    dtFormatted = dtFormatted.split('.')[0].replaceAll(/-/g, '.').replace('T', ' ');

    return dtFormatted;
}
