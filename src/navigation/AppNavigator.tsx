import React, { useEffect, useState } from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import AuthNavigator from './AuthNavigator';
import TabNavigator from './TabNavigator';
import { RootStackParamList } from './types';

// Import các màn hình profile (giả lập)
import ProfileScreen from '../screens/Profile/ProfileScreen';
// import DetailsProfileScreen from '../screens/Profile/DetailsProfileScreen';
// import AccountSettingsScreen from '../screens/Profile/AccountSettingsScreen';
// import AccountSecurityScreen from '../screens/Profile/AccountSecurityScreen';
// import EditProfileScreen from '../screens/Profile/EditProfileScreen';

const Stack = createNativeStackNavigator<RootStackParamList>();

const AppNavigator = () => {
  // ✅ Dữ liệu giả lập: Mặc định cho là người dùng đã đăng nhập
  const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null);

  useEffect(() => {
    // Giả lập: Sau 1s sẽ coi như kiểm tra xong, cho là user đã đăng nhập
    const timer = setTimeout(() => {
      setIsAuthenticated(true); // đổi thành false nếu muốn test màn hình Auth
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  if (isAuthenticated === null) return null; // Có thể thêm màn hình loading ở đây

  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      {isAuthenticated ? (
        <>
          <Stack.Screen name="Main" component={TabNavigator} />
          {/* <Stack.Screen name="DetailsProfileScreen" component={DetailsProfileScreen} />
          <Stack.Screen name="EditProfileScreen" component={EditProfileScreen} />
          <Stack.Screen name="AccountSettingsScreen" component={AccountSettingsScreen} />
          <Stack.Screen name="AccountSecurityScreen" component={AccountSecurityScreen} /> */}
        </>
      ) : (
        <Stack.Screen name="Auth" component={AuthNavigator} />
      )}
    </Stack.Navigator>
  );
};

export default AppNavigator;
