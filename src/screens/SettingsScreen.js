const handleClearData = () => {
  Alert.alert(
    'Clear All Data',
    'Are you sure you want to clear all detection history and reset stats?',
    [
      { text: 'Cancel', style: 'cancel' },
      { 
        text: 'Clear All', 
        style: 'destructive',
        onPress: () => {
          clearData();
          Alert.alert('Success', 'All data has been cleared');
        }
      },
    ]
  );
};