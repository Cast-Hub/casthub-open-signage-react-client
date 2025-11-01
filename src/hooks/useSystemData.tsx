import { v4 as uuidv4 } from 'uuid';
const ID_KEY = 'id';

type UserData = {
    DeviceUniqueId: string;
    DeviceMetadata: {
        OperationSystem: string;
        DeviceName: string;
        DeviceModel: string;
        DeviceManufacturer: string;
        OSVersion: string;
        BuildVersion: string;
        ScreenResolutionWidth: number;
        ScreenResolutionHeight: number;
        ScreenDPI: number;
        NetworkType: string;
        HostName: string;
        IPAddress: string;
        Culture: string;
        TotalRAM: number;
        Region: string;
        UsedRAM: number;
        Processor: string;
        TotalStorage: number;
        FreeStorage: number;
    };
};

const userData: UserData = {
    "DeviceUniqueId": "",
    "DeviceMetadata": {
        "OperationSystem": "BROWSER",
        "DeviceName": "WEB",
        "DeviceModel": "",
        "DeviceManufacturer": "",
        "OSVersion": "",
        "BuildVersion": "",
        "ScreenResolutionWidth": 0,
        "ScreenResolutionHeight": 0,
        "ScreenDPI": 0,
        "NetworkType": "Internet",
        "HostName": "localhost",
        "IPAddress": "",
        "Culture": "en-US",
        "TotalRAM": 0,
        "Region": "US",
        "UsedRAM": 0,
        "Processor": "",
        "TotalStorage": 0,
        "FreeStorage": 0
    }
}

const getOSFromUserAgent = () => {
    const userAgent = navigator.userAgent;
    if (userAgent.indexOf('Win') !== -1) return 'Windows';
    if (userAgent.indexOf('Mac') !== -1) return 'macOS';
    if (userAgent.indexOf('Linux') !== -1) return 'Linux';
    if (userAgent.indexOf('Android') !== -1) return 'Android';
    if (userAgent.indexOf('like Mac') !== -1) return 'iOS';
    return 'Unknown';
};



// Example function to fill userData with appropriate values
async function fillUserData(userData: UserData): Promise<UserData> {
    // Use browser APIs to fill the data
    userData.DeviceMetadata.OperationSystem = getOSFromUserAgent();
    userData.DeviceMetadata.DeviceModel = navigator.userAgent; // General info about device/browser
    //userData.DeviceMetadata.OSVersion = navigator.platform; // OS version/platform
    userData.DeviceMetadata.ScreenResolutionWidth = window.screen.width;
    userData.DeviceMetadata.ScreenResolutionHeight = window.screen.height;
    //userData.DeviceMetadata.ScreenDPI = window.devicePixelRatio || 1;
    userData.DeviceMetadata.NetworkType = navigator.onLine ? 'Internet' : 'Offline';
    userData.DeviceMetadata.HostName = window.location.hostname;
    userData.DeviceMetadata.Culture = navigator.language;
    userData.DeviceMetadata.TotalRAM = 'deviceMemory' in navigator ? (navigator as any).deviceMemory : 0;
    userData.DeviceMetadata.Processor = navigator.hardwareConcurrency ? `${navigator.hardwareConcurrency} cores` : '';

    // Fetch storage info if available
    if (navigator.storage && navigator.storage.estimate) {
        const { quota, usage } = await navigator.storage.estimate();
        userData.DeviceMetadata.TotalStorage = quota || 0;
        userData.DeviceMetadata.FreeStorage = quota && usage ? quota - usage : 0;
    }

    // Fetch IP address from an external service
    try {
        const response = await fetch('https://api.ipify.org?format=json');
        const data = await response.json();
        userData.DeviceMetadata.IPAddress = data.ip;
    } catch (error) {
        console.error('Failed to fetch IP address', error);
    }

    return userData;
}

export const useSystemData = () => {
    let id = getIdFromStorage();
    if (!id) {
        id = uuidv4();
        if (id != null) {
            localStorage.setItem(ID_KEY, id);
        }
    }

    try {
        fillUserData(userData)
    } catch (error: any) {
        console.warn("Cannot fill user data.", error);
    };
    userData.DeviceUniqueId = id;

    return userData;
}

export const getIdFromStorage = () => localStorage.getItem(ID_KEY);