
import { Topic } from './types';
import { 
    PowerIcon, 
    PhoneIcon, 
    ChatBubbleIcon, 
    CameraIcon, 
    WifiIcon, 
    CogIcon,
    HomeIcon,
    PenIcon,
    AppStoreIcon,
    BellIcon,
    MapIcon,
    HeartIcon,
    ShieldIcon,
    MicrophoneIcon,
    UserGroupIcon
} from './components/IconComponents';

export const TOPICS: Topic[] = [
    {
        id: 'power',
        title: 'Turning On/Off & Unlocking',
        description: 'Learn how to power your phone and unlock the screen.',
        icon: PowerIcon,
    },
    {
        id: 'calls',
        title: 'Making Calls',
        description: 'How to make and receive phone calls.',
        icon: PhoneIcon,
    },
    {
        id: 'texts',
        title: 'Sending Texts',
        description: 'Send text messages to your friends and family.',
        icon: ChatBubbleIcon,
    },
    {
        id: 'camera',
        title: 'Using the Camera',
        description: 'Take photos, videos, and make video calls.',
        icon: CameraIcon,
    },
    {
        id: 'wifi',
        title: 'Connecting to Wi-Fi',
        description: 'Connect to wireless internet at home or in public.',
        icon: WifiIcon,
    },
    {
        id: 'settings',
        title: 'Adjusting Settings',
        description: 'Change font size, volume, and screen brightness.',
        icon: CogIcon,
    },
    {
        id: 'homescreen',
        title: 'Organizing Home Screen',
        description: 'Clean up your home screen for easier navigation.',
        icon: HomeIcon,
    },
    {
        id: 'stylus',
        title: 'Using a Stylus',
        description: 'A helpful tool for easier screen navigation.',
        icon: PenIcon,
    },
    {
        id: 'apps',
        title: 'Downloading Apps',
        description: 'Install new apps from the App Store or Google Play.',
        icon: AppStoreIcon,
    },
    {
        id: 'reminders',
        title: 'Setting Up Reminders',
        description: 'For medications, appointments, and other tasks.',
        icon: BellIcon,
    },
    {
        id: 'navigation',
        title: 'Using Maps for Navigation',
        description: 'Get step-by-step directions with GPS.',
        icon: MapIcon,
    },
    {
        id: 'health',
        title: 'Health & Safety Apps',
        description: 'Use health tracking and emergency (SOS) features.',
        icon: HeartIcon,
    },
    {
        id: 'safety',
        title: 'Internet Safety',
        description: 'Learn to avoid spam, scams, and malicious links.',
        icon: ShieldIcon,
    },
    {
        id: 'voice',
        title: 'Using Voice Commands',
        description: 'Use your voice to make calls, send texts, and more.',
        icon: MicrophoneIcon,
    },
    {
        id: 'remote',
        title: 'Remote Assistance',
        description: 'Allow a trusted person to help you with your phone remotely.',
        icon: UserGroupIcon,
    },
];
