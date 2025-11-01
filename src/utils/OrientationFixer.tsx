export default class OrientationFixer {
    /**
     * @param {File} file
     * @returns {Promise<number>}
     */
    async determineOrientation(file: File): Promise<number> {
        const data = await this._readFileToArrayBuffer(file);
        const dataView = new DataView(data);
        return this._isJpegFile(data, dataView) ? (this._getOrientationValueFromJpegData(dataView) || 1) : 1;
    }

    /**
     * @param {File} file
     * @returns {Promise<string>}
     */
    async getBase64Image(file: File): Promise<string> {
        const data = await this._readFileToArrayBuffer(file);
        return "data:" + file.type + ";base64," + window.btoa(
            Array.from(new Uint8Array(data)).reduce((acc, byte) => acc + String.fromCharCode(byte), '')
        );
    }

    /**
     * @param {number} orientation
     * @returns {string | undefined}
     */
    getCssTransformationByOrientationValue(orientation: number): string | undefined {
        const map: Record<number, string> = {
            1: '',
            2: 'rotateY(180deg)',
            3: 'rotate(180deg)',
            4: 'rotate(180deg) rotateY(180deg)',
            5: 'rotate(270deg) rotateY(180deg)',
            6: 'rotate(90deg)',
            7: 'rotate(90deg) rotateY(180deg)',
            8: 'rotate(270deg)'
        };

        if (map[orientation] !== undefined) {
            return map[orientation];
        } else {
            console.error('Unknown orientation: ' + orientation + '.');
        }
    }

    /**
     * @param {File} file
     * @returns {Promise<ArrayBuffer>}
     * @private
     */
    private _readFileToArrayBuffer(file: File): Promise<ArrayBuffer> {
        return new Promise((resolve, reject) => {
            const fileReader = new FileReader();
            fileReader.onloadend = (progressEvent: ProgressEvent<FileReader>) => {
                try {
                    const result = progressEvent.target?.result;
                    if (result instanceof ArrayBuffer) {
                        resolve(result);
                    } else {
                        reject(new Error("Could not read file as ArrayBuffer"));
                    }
                } catch (error) {
                    reject(error);
                }
            };
            fileReader.readAsArrayBuffer(file);
        });
    }

    /**
     * @param {DataView} dataView
     * @returns {number | undefined} A number between 1 and 8, or undefined if not found.
     *          In case of undefined, 1 (no rotation) should be assumed.
     */
    private _getOrientationValueFromJpegData(dataView: DataView): number | undefined {
        const exifStartUInt16 = 0xFFE1;
        const orientationTagUInt16 = 0x0112;
        const intelFormatLittleEndianIndicator = 0x4949;

        const exifStartIndex = this._findUInt16InDataView(dataView, exifStartUInt16, { start: 2 });
        if (exifStartIndex !== undefined) {
            const isLittleEndian = dataView.getUint16(exifStartIndex + 10) === intelFormatLittleEndianIndicator;
            const exifEndIndex = (exifStartIndex + 2) + dataView.getUint16(exifStartIndex + 2, isLittleEndian);

            const orientationTagIndex = this._findUInt16InDataView(dataView, orientationTagUInt16, {
                start: exifStartIndex + 12,
                end: exifEndIndex,
                isLittleEndian
            });

            if (orientationTagIndex !== undefined) {
                return dataView.getUint16(orientationTagIndex + 8, isLittleEndian);
            }
        }
        return undefined;
    }

    /**
     * @param {ArrayBuffer} data
     * @param {DataView} dataView
     * @returns {boolean}
     * @private
     */
    private _isJpegFile(data: ArrayBuffer, dataView: DataView): boolean {
        return data.byteLength >= 2 && dataView.getUint16(0) === 0xFFD8;
    }

    /**
     * @param {DataView} dataView
     * @param {number} search Two bytes. E.g. 0xFFE1
     * @param {object} options Optional object for search parameters
     * @returns {number | undefined} The byteIndex of "search" in the data, or undefined if not found.
     * @private
     */
    private _findUInt16InDataView(
        dataView: DataView,
        search: number,
        options: { start?: number; end?: number; isLittleEndian?: boolean } = {}
    ): number | undefined {
        const { start = 0, end = dataView.byteLength, isLittleEndian = false } = options;
        let index = start;

        while (index < end - 2) {
            if (dataView.getUint16(index, isLittleEndian) === search) {
                return index;
            }
            index += 2;
        }
        return undefined;
    }
}
