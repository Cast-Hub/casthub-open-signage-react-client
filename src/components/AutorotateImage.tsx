import React, { useState, useEffect } from 'react';
import OrientationFixer from '../utils/OrientationFixer'; // Assume OrientationFixer is in the same directory

type Props = {
    src: string;
    alt?: string;
}

const AutoRotateImage = ({ src, alt = 'Rotated Image' }: Props) => {
    const [imageDataUrl, setImageDataUrl] = useState<string | null>(null);
    const [cssTransform, setCssTransform] = useState<string>('');

    useEffect(() => {
        const orientationFixer = new OrientationFixer();

        const processImage = async (url: string) => {
            try {
                let file: File | undefined;
                let base64Image: string;

                // If it's a remote URL, fetch the file and convert it to Blob
                if (!url.startsWith('data:image/')) {
                    const response = await fetch(url);
                    const blob = await response.blob();
                    file = new File([blob], 'image.jpg', { type: blob.type });
                }

                // If file is defined (remote image), get its orientation and base64
                if (file) {
                    const orientation = await orientationFixer.determineOrientation(file);
                    base64Image = await orientationFixer.getBase64Image(file);
                    const transform = orientationFixer.getCssTransformationByOrientationValue(orientation);
                    setCssTransform(transform || '');
                } else {
                    // If the URL is already base64, directly use it
                    base64Image = url;
                }

                setImageDataUrl(base64Image); // Set the processed base64 image as data URL
            } catch (error) {
                console.error('Error processing image:', error);
                setImageDataUrl(null);
            }
        };

        processImage(src); // Call the async function to process the image
    }, [src]);

    return (
        <>
            {imageDataUrl ? (
                <img
                    src={imageDataUrl}
                    alt={alt}
                    style={{
                        objectFit: 'contain',
                        position: 'relative',
                        overflow: 'hidden',
                        width: '100%',
                        height: '100vh',
                        transform: cssTransform // Apply the CSS transformation based on EXIF orientation
                    }}
                />
            ) : (
                <p>Loading image...</p>
            )}
        </>
    );
};

export default AutoRotateImage;
