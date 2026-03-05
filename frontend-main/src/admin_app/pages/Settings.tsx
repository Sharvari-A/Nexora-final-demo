import React, { useState } from 'react';
import { Save, CheckCircle2, Moon, Sun, Bell, BellOff, Volume2, VolumeX } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Label } from '../components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { Switch } from '../components/ui/switch';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../components/ui/select';
import { toast } from 'sonner';
import { useTheme } from '../context/ThemeContext';

export const Settings: React.FC = () => {
  const { theme, setTheme } = useTheme();
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [soundNotifications, setSoundNotifications] = useState(false);
  const [academicYear, setAcademicYear] = useState('2025-2026');
  const [dateFormat, setDateFormat] = useState('DD/MM/YYYY');
  const [language, setLanguage] = useState('English');

  const handleThemeChange = (newTheme: 'light' | 'dark') => {
    setTheme(newTheme);
    toast.success(`Theme changed to ${newTheme} mode`, {
      description: 'Your theme preference has been updated',
    });
  };

  const handleSaveNotificationSettings = () => {
    toast.success('Notification settings saved successfully!', {
      description: 'Your notification preferences have been updated',
    });
  };

  const handleSaveSystemPreferences = () => {
    toast.success('System preferences saved successfully!', {
      description: `Academic year set to ${academicYear}`,
    });
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Settings</h1>
        <p className="text-gray-600 mt-1">Manage system settings and preferences</p>
      </div>

      <Tabs defaultValue="theme" className="space-y-4">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="theme">Theme Settings</TabsTrigger>
          <TabsTrigger value="notifications">Notification Settings</TabsTrigger>
          <TabsTrigger value="system">System Preferences</TabsTrigger>
        </TabsList>

        {/* Theme Settings */}
        <TabsContent value="theme">
          <Card>
            <CardHeader>
              <CardTitle>Theme Settings</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <Label className="text-base mb-4 block">Choose your theme</Label>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div
                    className={`cursor-pointer border-2 rounded-lg p-6 transition-all ${
                      theme === 'light'
                        ? 'border-blue-500 bg-blue-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                    onClick={() => handleThemeChange('light')}
                  >
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div className="bg-yellow-100 p-3 rounded-full">
                          <Sun className="w-6 h-6 text-yellow-600" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-gray-900">Light Mode</h3>
                          <p className="text-sm text-gray-600">Classic bright theme</p>
                        </div>
                      </div>
                      {theme === 'light' && (
                        <CheckCircle2 className="w-6 h-6 text-blue-600" />
                      )}
                    </div>
                    <div className="bg-white border rounded p-4 space-y-2">
                      <div className="h-2 bg-gray-200 rounded w-3/4"></div>
                      <div className="h-2 bg-gray-200 rounded w-1/2"></div>
                      <div className="h-2 bg-gray-200 rounded w-2/3"></div>
                    </div>
                  </div>

                  <div
                    className={`cursor-pointer border-2 rounded-lg p-6 transition-all ${
                      theme === 'dark'
                        ? 'border-blue-500 bg-blue-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                    onClick={() => handleThemeChange('dark')}
                  >
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div className="bg-gray-700 p-3 rounded-full">
                          <Moon className="w-6 h-6 text-gray-200" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-gray-900">Dark Mode</h3>
                          <p className="text-sm text-gray-600">Easy on the eyes</p>
                        </div>
                      </div>
                      {theme === 'dark' && (
                        <CheckCircle2 className="w-6 h-6 text-blue-600" />
                      )}
                    </div>
                    <div className="bg-gray-800 border border-gray-700 rounded p-4 space-y-2">
                      <div className="h-2 bg-gray-600 rounded w-3/4"></div>
                      <div className="h-2 bg-gray-600 rounded w-1/2"></div>
                      <div className="h-2 bg-gray-600 rounded w-2/3"></div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t">
                <div className="flex items-center justify-between p-4 bg-blue-50 rounded-lg">
                  <div>
                    <p className="font-medium text-gray-900">Current Theme</p>
                    <p className="text-sm text-gray-600 mt-1">
                      {theme === 'light' ? 'Light Mode is active' : 'Dark Mode is active'}
                    </p>
                  </div>
                  <div className={`p-3 rounded-full ${theme === 'light' ? 'bg-yellow-100' : 'bg-gray-700'}`}>
                    {theme === 'light' ? (
                      <Sun className="w-6 h-6 text-yellow-600" />
                    ) : (
                      <Moon className="w-6 h-6 text-gray-200" />
                    )}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Notification Settings */}
        <TabsContent value="notifications">
          <Card>
            <CardHeader>
              <CardTitle>Notification Settings</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 border rounded-lg">
                  <div className="flex items-center gap-3">
                    {notificationsEnabled ? (
                      <Bell className="w-5 h-5 text-blue-600" />
                    ) : (
                      <BellOff className="w-5 h-5 text-gray-400" />
                    )}
                    <div>
                      <Label htmlFor="notifications" className="text-base font-medium cursor-pointer">
                        Enable Notifications
                      </Label>
                      <p className="text-sm text-gray-600 mt-1">
                        Receive notifications about important updates
                      </p>
                    </div>
                  </div>
                  <Switch
                    id="notifications"
                    checked={notificationsEnabled}
                    onCheckedChange={setNotificationsEnabled}
                  />
                </div>

                <div className="flex items-center justify-between p-4 border rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="w-5 h-5 flex items-center justify-center">
                      <div className={`w-3 h-3 rounded-full ${emailNotifications ? 'bg-green-500' : 'bg-gray-300'}`}></div>
                    </div>
                    <div>
                      <Label htmlFor="email-notifications" className="text-base font-medium cursor-pointer">
                        Email Notifications
                      </Label>
                      <p className="text-sm text-gray-600 mt-1">
                        Get updates via email
                      </p>
                    </div>
                  </div>
                  <Switch
                    id="email-notifications"
                    checked={emailNotifications}
                    onCheckedChange={setEmailNotifications}
                    disabled={!notificationsEnabled}
                  />
                </div>

                <div className="flex items-center justify-between p-4 border rounded-lg">
                  <div className="flex items-center gap-3">
                    {soundNotifications ? (
                      <Volume2 className="w-5 h-5 text-purple-600" />
                    ) : (
                      <VolumeX className="w-5 h-5 text-gray-400" />
                    )}
                    <div>
                      <Label htmlFor="sound-notifications" className="text-base font-medium cursor-pointer">
                        Sound Notifications
                      </Label>
                      <p className="text-sm text-gray-600 mt-1">
                        Play sound for new notifications
                      </p>
                    </div>
                  </div>
                  <Switch
                    id="sound-notifications"
                    checked={soundNotifications}
                    onCheckedChange={setSoundNotifications}
                    disabled={!notificationsEnabled}
                  />
                </div>
              </div>

              <Button
                className="w-full bg-blue-600 hover:bg-blue-700"
                onClick={handleSaveNotificationSettings}
              >
                <Save className="w-4 h-4 mr-2" />
                Save Notification Settings
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        {/* System Preferences */}
        <TabsContent value="system">
          <Card>
            <CardHeader>
              <CardTitle>System Preferences</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div>
                  <Label htmlFor="academicYear" className="text-base font-medium">
                    Academic Year
                  </Label>
                  <p className="text-sm text-gray-600 mb-2">
                    Select the current academic year
                  </p>
                  <Select value={academicYear} onValueChange={setAcademicYear}>
                    <SelectTrigger id="academicYear">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="2024-2025">2024-2025</SelectItem>
                      <SelectItem value="2025-2026">2025-2026</SelectItem>
                      <SelectItem value="2026-2027">2026-2027</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="dateFormat" className="text-base font-medium">
                    Date Format
                  </Label>
                  <p className="text-sm text-gray-600 mb-2">
                    Choose your preferred date format
                  </p>
                  <Select value={dateFormat} onValueChange={setDateFormat}>
                    <SelectTrigger id="dateFormat">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="DD/MM/YYYY">DD/MM/YYYY</SelectItem>
                      <SelectItem value="MM/DD/YYYY">MM/DD/YYYY</SelectItem>
                      <SelectItem value="YYYY-MM-DD">YYYY-MM-DD</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="language" className="text-base font-medium">
                    Language
                  </Label>
                  <p className="text-sm text-gray-600 mb-2">
                    Select system language
                  </p>
                  <Select value={language} onValueChange={setLanguage}>
                    <SelectTrigger id="language">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="English">English</SelectItem>
                      <SelectItem value="Hindi">Hindi</SelectItem>
                      <SelectItem value="Marathi">Marathi</SelectItem>
                      <SelectItem value="Tamil">Tamil</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="pt-4 border-t">
                <div className="bg-gray-50 rounded-lg p-4 space-y-2">
                  <p className="text-sm font-medium text-gray-900">Current Configuration</p>
                  <div className="grid grid-cols-2 gap-2 text-sm">
                    <span className="text-gray-600">Academic Year:</span>
                    <span className="font-medium text-gray-900">{academicYear}</span>
                    <span className="text-gray-600">Date Format:</span>
                    <span className="font-medium text-gray-900">{dateFormat}</span>
                    <span className="text-gray-600">Language:</span>
                    <span className="font-medium text-gray-900">{language}</span>
                  </div>
                </div>
              </div>

              <Button
                className="w-full bg-blue-600 hover:bg-blue-700"
                onClick={handleSaveSystemPreferences}
              >
                <Save className="w-4 h-4 mr-2" />
                Save System Preferences
              </Button>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};