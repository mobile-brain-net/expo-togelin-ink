import { StyleSheet } from 'react-native';
import { WebView } from 'react-native-webview';

import { renderInkRecordPage, useInkBook } from '../ink';
import { inkColors } from '../theme/inkColors';

export function InkRecordScreen() {
  const { madderScoops, woadScoops, recipes } = useInkBook();
  const html = renderInkRecordPage({ madderScoops, woadScoops, recipes });

  return (
    <WebView
      source={{ html }}
      originWhitelist={['about:blank']}
      javaScriptEnabled={false}
      domStorageEnabled={false}
      setSupportMultipleWindows={false}
      allowFileAccess={false}
      onShouldStartLoadWithRequest={(request) => request.url === 'about:blank'}
      style={styles.page}
    />
  );
}

const styles = StyleSheet.create({
  page: {
    flex: 1,
    backgroundColor: inkColors.field,
  },
});
