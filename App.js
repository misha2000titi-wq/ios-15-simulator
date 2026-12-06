
import React, { useState, useEffect, useRef } from 'react';
import {
  View, Text, Pressable, ScrollView, StyleSheet,
  StatusBar, Dimensions, Animated, Switch
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { BlurView } from 'expo-blur';

const { width, height } = Dimensions.get('window');

const apps = [
  { name: 'FaceTime', icon: '▣', color: '#30D158' },
  { name: 'Календарь', icon: '27', color: '#FFFFFF', dark: true },
  { name: 'Фото', icon: '✿', color: '#FFFFFF', dark: true },
  { name: 'Камера', icon: '◉', color: '#D5D5D5', dark: true },
  { name: 'Почта', icon: '✉', color: '#1689ED' },
  { name: 'Часы', icon: '◷', color: '#FFFFFF', dark: true },
  { name: 'Карты', icon: '➤', color: '#FFFFFF', dark: true },
  { name: 'Погода', icon: '☀', color: '#43A9ED' },
  { name: 'Настройки', icon: '⚙', color: '#A0A3AA' },
  { name: 'Заметки', icon: '▤', color: '#F8D84E', dark: true },
  { name: 'App Store', icon: 'A', color: '#1689ED' },
  { name: 'Музыка', icon: '♫', color: '#F64B72' },
  { name: 'Напоминания', icon: '☷', color: '#FFFFFF', dark: true },
  { name: 'Подкасты', icon: '◉', color: '#A44BE8' },
  { name: 'TV', icon: 'TV', color: '#202020' },
  { name: 'Здоровье', icon: '♥', color: '#FFFFFF', dark: true }
];

const dockApps = [
  { name: 'Телефон', icon: '☎', color: '#30D158' },
  { name: 'Safari', icon: '◎', color: '#1689ED' },
  { name: 'Сообщения', icon: '●', color: '#30D158' },
  { name: 'Музыка', icon: '♫', color: '#F64B72' }
];

export default function App() {
  const [screen, setScreen] = useState('lock');
  const [opened, setOpened] = useState('');
  const [page, setPage] = useState(0);
  const [time, setTime] = useState(new Date());

  const [toggles, setToggles] = useState({
    wifi: true,
    bluetooth: true,
    airplane: false,
    focus: false,
    rotation: false,
    battery: false
  });

  const [settings, setSettings] = useState({
    dark: false,
    notifications: true,
    sounds: true,
    autoBrightness: true
  });

  const [brightness, setBrightness] = useState(80);
  const [volume, setVolume] = useState(65);

  const animation = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const clock = time.toLocaleTimeString('ru-RU', {
    hour: '2-digit',
    minute: '2-digit'
  });

  const date = time.toLocaleDateString('ru-RU', {
    weekday: 'long',
    day: 'numeric',
    month: 'long'
  });

  const changeScreen = (next) => {
    Animated.timing(animation, {
      toValue: 0,
      duration: 180,
      useNativeDriver: true
    }).start(() => {
      setScreen(next);
      animation.setValue(0);
      Animated.timing(animation, {
        toValue: 1,
        duration: 280,
        useNativeDriver: true
      }).start();
    });
  };

  const unlock = () => changeScreen('home');

  const openApp = (name) => {
    setOpened(name);
    changeScreen('app');
  };

  const goHome = () => {
    setOpened('');
    changeScreen('home');
  };

  const toggle = (key) => {
    setToggles(old => ({
      ...old,
      [key]: !old[key]
    }));
  };

  const settingToggle = (key) => {
    setSettings(old => ({
      ...old,
      [key]: !old[key]
    }));
  };

  const renderIcon = (app) => (
    <Pressable
      key={app.name}
      style={styles.app}
      onPress={() => openApp(app.name)}
    >
      <View style={[
        styles.icon,
        { backgroundColor: app.color }
      ]}>
        <Text style={[
          styles.iconText,
          app.dark && { color: '#222' }
        ]}>
          {app.icon}
        </Text>
      </View>
      <Text style={styles.appName} numberOfLines={1}>
        {app.name}
      </Text>
    </Pressable>
  );

  const renderToggle = (key, title, symbol) => (
    <Pressable
      key={key}
      style={[
        styles.controlTile,
        toggles[key] && styles.controlActive
      ]}
      onPress={() => toggle(key)}
    >
      <Text style={styles.controlSymbol}>{symbol}</Text>
      <Text style={styles.controlName}>{title}</Text>
      <Text style={styles.controlState}>
        {toggles[key] ? 'Включено' : 'Выключено'}
      </Text>
    </Pressable>
  );

  const renderSetting = (title, key) => (
    <View style={styles.settingRow} key={key}>
      <Text style={styles.settingText}>{title}</Text>
      <Switch
        value={settings[key]}
        onValueChange={() => settingToggle(key)}
        trackColor={{ true: '#34C759', false: '#D1D1D6' }}
      />
    </View>
  );

  return (
    <View style={styles.container}>
      <StatusBar hidden />

      <Animated.View style={[
        styles.full,
        { opacity: animation }
      ]}>

        {screen === 'lock' && (
          <LinearGradient
            colors={['#0878DC', '#367D9D', '#152F5B']}
            style={styles.lockScreen}
          >
            <View style={styles.orbLock} />

            <View style={styles.status}>
              <Text style={styles.white}>MTS RUS</Text>
              <Text style={styles.white}>●  Wi-Fi  ▰</Text>
            </View>

            <Pressable style={styles.lockMain} onPress={unlock}>
              <Text style={styles.lockDate}>{date}</Text>
              <Text style={styles.lockTime}>{clock}</Text>
              <Text style={styles.unlockText}>
                Нажмите, чтобы разблокировать
              </Text>
            </Pressable>

            <View style={styles.lockBottom}>
              <Pressable style={styles.lockCircle}>
                <Text style={styles.lockCircleText}>☼</Text>
              </Pressable>
              <Pressable style={styles.lockCircle}>
                <Text style={styles.lockCircleText}>▣</Text>
              </Pressable>
            </View>

            <View style={styles.indicator} />
          </LinearGradient>
        )}

        {screen === 'home' && (
          <LinearGradient
            colors={['#0878E9', '#328B9E', '#F3A05B', '#173E82']}
            locations={[0, 0.4, 0.75, 1]}
            style={styles.home}
          >
            <View style={styles.orb1} />
            <View style={styles.orb2} />
            <View style={styles.orb3} />

            <View style={styles.status}>
              <Text style={styles.white}>{clock}</Text>
              <Pressable onPress={() => changeScreen('control')}>
                <Text style={styles.white}>●  Wi-Fi  ▰</Text>
              </Pressable>
            </View>

            <ScrollView
              horizontal
              pagingEnabled
              showsHorizontalScrollIndicator={false}
              onMomentumScrollEnd={(event) => {
                setPage(
                  Math.round(
                    event.nativeEvent.contentOffset.x / width
                  )
                );
              }}
              style={styles.pages}
            >
              <View style={{ width }}>
                <Text style={styles.homeDate}>{date}</Text>

                <View style={styles.widgets}>
                  <BlurView intensity={35} tint="light" style={styles.weatherWidget}>
                    <Text style={styles.widgetLocation}>Моя погода</Text>
                    <Text style={styles.temperature}>18°</Text>
                    <Text style={styles.widgetDescription}>☀ Ясно</Text>
                    <Text style={styles.widgetDescription}>↓ 7°  ↑ 20°</Text>
                  </BlurView>

                  <View style={styles.calendarWidget}>
                    <Text style={styles.calendarDay}>Вторник</Text>
                    <Text style={styles.calendarNumber}>
                      {time.getDate()}
                    </Text>
                    <Text style={styles.calendarEvent}>Нет событий</Text>
                  </View>
                </View>

                <View style={styles.appGrid}>
                  {apps.slice(0, 12).map(renderIcon)}
                </View>
              </View>

              <View style={{ width }}>
                <Text style={styles.homeDate}>Библиотека приложений</Text>
                <View style={styles.appGrid}>
                  {apps.slice(12).map(renderIcon)}
                </View>
              </View>
            </ScrollView>

            <View style={styles.pageDots}>
              <View style={[styles.dot, page === 0 && styles.dotActive]} />
              <View style={[styles.dot, page === 1 && styles.dotActive]} />
            </View>

            <BlurView intensity={55} tint="light" style={styles.dock}>
              {dockApps.map(app => (
                <Pressable
                  key={app.name}
                  onPress={() => openApp(app.name)}
                  style={[
                    styles.dockIcon,
                    { backgroundColor: app.color }
                  ]}
                >
                  <Text style={styles.dockSymbol}>{app.icon}</Text>
                </Pressable>
              ))}
            </BlurView>

            <View style={styles.indicator} />
          </LinearGradient>
        )}

        {screen === 'control' && (
          <LinearGradient
            colors={['#283B55', '#101C30']}
            style={styles.controlScreen}
          >
            <View style={styles.controlHeader}>
              <Text style={styles.controlHeading}>
                Пункт управления
              </Text>
              <Pressable onPress={goHome}>
                <Text style={styles.close}>Готово</Text>
              </Pressable>
            </View>

            <View style={styles.controlGrid}>
              {renderToggle('airplane', 'Авиарежим', '✈')}
              {renderToggle('wifi', 'Wi-Fi', '◉')}
              {renderToggle('bluetooth', 'Bluetooth', 'ᛒ')}
              {renderToggle('focus', 'Фокусирование', '☾')}
              {renderToggle('rotation', 'Поворот', '↻')}
              {renderToggle('battery', 'Энергосбережение', '▰')}
            </View>

            <View style={styles.controlCard}>
              <Text style={styles.controlCardTitle}>Яркость</Text>
              <Text style={styles.sliderIcon}>☀</Text>
              <View style={styles.sliderTrack}>
                <View style={[styles.sliderFill, { width: `${brightness}%` }]} />
              </View>
              <View style={styles.sliderButtons}>
                <Pressable onPress={() => setBrightness(Math.max(0, brightness - 10))}>
                  <Text style={styles.white}>−</Text>
                </Pressable>
                <Pressable onPress={() => setBrightness(Math.min(100, brightness + 10))}>
                  <Text style={styles.white}>+</Text>
                </Pressable>
              </View>
            </View>

            <View style={styles.controlCard}>
              <Text style={styles.controlCardTitle}>Громкость</Text>
              <Text style={styles.sliderIcon}>♫</Text>
              <View style={styles.sliderTrack}>
                <View style={[styles.sliderFill, { width: `${volume}%` }]} />
              </View>
              <View style={styles.sliderButtons}>
                <Pressable onPress={() => setVolume(Math.max(0, volume - 10))}>
                  <Text style={styles.white}>−</Text>
                </Pressable>
                <Pressable onPress={() => setVolume(Math.min(100, volume + 10))}>
                  <Text style={styles.white}>+</Text>
                </Pressable>
              </View>
            </View>

            <View style={styles.indicator} />
          </LinearGradient>
        )}

        {screen === 'app' && (
          <View style={[
            styles.appScreen,
            settings.dark && { backgroundColor: '#17171B' }
          ]}>
            <View style={styles.appHeader}>
              <Pressable onPress={goHome}>
                <Text style={styles.back}>‹ Домой</Text>
              </Pressable>
              <Text style={styles.headerClock}>{clock}</Text>
            </View>

            <ScrollView>
              <Text style={[
                styles.openedTitle,
                settings.dark && { color: 'white' }
              ]}>
                {opened}
              </Text>

              {opened === 'Настройки' ? (
                <>
                  <View style={styles.profile}>
                    <View style={styles.avatar}>
                      <Text style={styles.avatarText}>М</Text>
                    </View>
                    <View>
                      <Text style={styles.profileName}>Misha</Text>
                      <Text style={styles.muted}>
                        Apple ID, iCloud, контент и покупки
                      </Text>
                    </View>
                    <Text style={styles.arrow}>›</Text>
                  </View>

                  <View style={styles.settingsGroup}>
                    {renderSetting('Тёмный режим', 'dark')}
                    {renderSetting('Уведомления', 'notifications')}
                    {renderSetting('Звуки', 'sounds')}
                    {renderSetting('Автояркость', 'autoBrightness')}
                  </View>

                  {[
                    'Основные',
                    'Экран и яркость',
                    'Обои',
                    'Siri и поиск',
                    'Конфиденциальность',
                    'Аккумулятор',
                    'Уведомления',
                    'Звуки и тактильные сигналы'
                  ].map(item => (
                    <Pressable key={item} style={styles.settingLink}>
                      <Text style={styles.settingText}>{item}</Text>
                      <Text style={styles.arrow}>›</Text>
                    </Pressable>
                  ))}
                </>
              ) : (
                <View style={styles.appPlaceholder}>
                  <Text style={styles.placeholderIcon}>
                    {apps.find(a => a.name === opened)?.icon || '●'}
                  </Text>
                  <Text style={styles.placeholderTitle}>
                    {opened}
                  </Text>
                  <Text style={styles.muted}>
                    Демонстрационное приложение iOS 15.7.9 Simulator
                  </Text>
                  <Text style={styles.muted}>
                    Интерфейс находится в разработке.
                  </Text>
                </View>
              )}
            </ScrollView>

            <View style={styles.indicatorDark} />
          </View>
        )}
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#172D4C'
  },
  full: {
    flex: 1
  },
  white: {
    color: 'white',
    fontSize: 15,
    fontWeight: '600'
  },
  status: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 27,
    paddingTop: 16
  },
  lockScreen: {
    flex: 1,
    justifyContent: 'space-between',
    paddingTop: 45,
    overflow: 'hidden'
  },
  orbLock: {
    position: 'absolute',
    width: 520,
    height: 520,
    borderRadius: 260,
    backgroundColor: '#1C9CD1',
    top: 180,
    left: -160
  },
  lockMain: {
    alignItems: 'center',
    marginBottom: 80
  },
  lockDate: {
    color: 'white',
    fontSize: 21,
    textTransform: 'capitalize'
  },
  lockTime: {
    color: 'white',
    fontSize: 86,
    fontWeight: '200',
    letterSpacing: -4
  },
  unlockText: {
    color: '#FFFFFFCC',
    marginTop: 30,
    fontSize: 14
  },
  lockBottom: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 35,
    paddingBottom: 35
  },
  lockCircle: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#FFFFFF35',
    alignItems: 'center',
    justifyContent: 'center'
  },
  lockCircleText: {
    color: 'white',
    fontSize: 25
  },
  indicator: {
    width: 135,
    height: 5,
    borderRadius: 5,
    backgroundColor: 'white',
    alignSelf: 'center',
    marginBottom: 9
  },
  home: {
    flex: 1,
    paddingTop: 43,
    overflow: 'hidden'
  },
  orb1: {
    position: 'absolute',
    width: 500,
    height: 500,
    borderRadius: 250,
    backgroundColor: '#086DE5',
    top: -160,
    left: -230
  },
  orb2: {
    position: 'absolute',
    width: 460,
    height: 460,
    borderRadius: 230,
    backgroundColor: '#EFA35B',
    bottom: 80,
    right: -230
  },
  orb3: {
    position: 'absolute',
    width: 350,
    height: 350,
    borderRadius: 175,
    backgroundColor: '#04AFA5',
    bottom: -180,
    left: -160
  },
  pages: {
    flex: 1,
    marginTop: 5
  },
  homeDate: {
    color: 'white',
    fontSize: 19,
    fontWeight: '600',
    marginHorizontal: 20,
    marginTop: 12,
    marginBottom: 14,
    textTransform: 'capitalize'
  },
  widgets: {
    flexDirection: 'row',
    paddingHorizontal: 13,
    gap: 12,
    marginBottom: 17
  },
  weatherWidget: {
    flex: 1,
    height: 142,
    borderRadius: 23,
    padding: 14,
    overflow: 'hidden'
  },
  widgetLocation: {
    color: 'white',
    fontSize: 14
  },
  temperature: {
    color: 'white',
    fontSize: 42,
    fontWeight: '300'
  },
  widgetDescription: {
    color: 'white',
    fontSize: 12
  },
  calendarWidget: {
    flex: 1,
    height: 142,
    backgroundColor: '#FFFFFF',
    borderRadius: 23,
    padding: 14
  },
  calendarDay: {
    color: '#F04444',
    fontSize: 14
  },
  calendarNumber: {
    color: '#111',
    fontSize: 43,
    fontWeight: '300'
  },
  calendarEvent: {
    color: '#888',
    fontSize: 12,
    marginTop: 6
  },
  appGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'flex-start',
    paddingHorizontal: 5
  },
  app: {
    width: '25%',
    alignItems: 'center',
    marginVertical: 10
  },
  icon: {
    width: 57,
    height: 57,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center'
  },
  iconText: {
    color: 'white',
    fontSize: 29,
    fontWeight: '500'
  },
  appName: {
    color: 'white',
    fontSize: 11,
    marginTop: 5,
    maxWidth: 82
  },
  pageDots: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
    marginBottom: 12
  },
  dot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: '#FFFFFF70'
  },
  dotActive: {
    backgroundColor: 'white'
  },
  dock: {
    marginHorizontal: 15,
    marginBottom: 10,
    height: 83,
    borderRadius: 25,
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    overflow: 'hidden'
  },
  dockIcon: {
    width: 53,
    height: 53,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center'
  },
  dockSymbol: {
    color: 'white',
    fontSize: 29
  },
  controlScreen: {
    flex: 1,
    paddingTop: 65,
    paddingHorizontal: 20
  },
  controlHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 22
  },
  controlHeading: {
    color: 'white',
    fontSize: 21,
    fontWeight: 'bold'
  },
  close: {
    color: '#A9D6FF',
    fontSize: 15
  },
  controlGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: 10
  },
  controlTile: {
    width: '48%',
    height: 105,
    backgroundColor: '#FFFFFF25',
    borderRadius: 20,
    padding: 13
  },
  controlActive: {
    backgroundColor: '#147CE5'
  },
  controlSymbol: {
    color: 'white',
    fontSize: 24
  },
  controlName: {
    color: 'white',
    fontSize: 14,
    marginTop: 7
  },
  controlState: {
    color: '#FFFFFFA0',
    fontSize: 10,
    marginTop: 3
  },
  controlCard: {
    backgroundColor: '#FFFFFF25',
    borderRadius: 20,
    padding: 17,
    marginTop: 14
  },
  controlCardTitle: {
    color: 'white',
    fontSize: 15,
    fontWeight: '600'
  },
  sliderIcon: {
    color: 'white',
    fontSize: 22,
    marginTop: 10
  },
  sliderTrack: {
    height: 9,
    borderRadius: 8,
    backgroundColor: '#FFFFFF45',
    marginTop: 10,
    overflow: 'hidden'
  },
  sliderFill: {
    height: 9,
    backgroundColor: 'white',
    borderRadius: 8
  },
  sliderButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 8
  },
  appScreen: {
    flex: 1,
    backgroundColor: '#F2F2F7',
    paddingTop: 60,
    paddingHorizontal: 20
  },
  appHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 28
  },
  back: {
    color: '#1689ED',
    fontSize: 18
  },
  headerClock: {
    color: '#888',
    fontSize: 14
  },
  openedTitle: {
    fontSize: 32,
    color: '#151515',
    fontWeight: 'bold',
    marginBottom: 22
  },
  profile: {
    backgroundColor: 'white',
    borderRadius: 17,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 18
  },
  avatar: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: '#A9ADB7',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12
  },
  avatarText: {
    color: 'white',
    fontSize: 24
  },
  profileName: {
    color: '#222',
    fontSize: 17,
    fontWeight: '600'
  },
  muted: {
    color: '#8B8B91',
    fontSize: 12,
    marginTop: 5
  },
  arrow: {
    color: '#999',
    fontSize: 23,
    marginLeft: 'auto'
  },
  settingsGroup: {
    backgroundColor: 'white',
    borderRadius: 16,
    paddingHorizontal: 15,
    marginBottom: 18
  },
  settingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
    borderBottomWidth: 0.5,
    borderBottomColor: '#E2E2E2'
  },
  settingText: {
    color: '#20232B',
    fontSize: 15
  },
  settingLink: {
    backgroundColor: 'white',
    padding: 16,
    borderBottomWidth: 0.5,
    borderBottomColor: '#E1E1E1',
    flexDirection: 'row',
    justifyContent: 'space-between'
  },
  appPlaceholder: {
    flex: 1,
    alignItems: 'center',
    paddingTop: 80
  },
  placeholderIcon: {
    fontSize: 75,
    color: '#1689ED'
  },
  placeholderTitle: {
    fontSize: 25,
    fontWeight: 'bold',
    marginTop: 20,
    color: '#222'
  },
  indicatorDark: {
    width: 135,
    height: 5,
    backgroundColor: '#222',
    borderRadius: 5,
    alignSelf: 'center',
    marginTop: 10,
    marginBottom: 9
  }
});
