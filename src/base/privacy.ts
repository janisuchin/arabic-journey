import { Linking, Platform } from 'react-native';

import { PRIVACY_URL } from './config';

/** Opens the privacy policy: the web editions open their own /privacy page, the apps open the hosted one. */
export function openPrivacyPolicy() {
  void Linking.openURL(Platform.OS === 'web' ? '/privacy' : PRIVACY_URL).catch(() => undefined);
}
