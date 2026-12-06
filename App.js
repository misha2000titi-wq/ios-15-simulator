
import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  Pressable,
  StyleSheet,
  StatusBar,
  ScrollView
} from 'react-native';

const apps = [
  ['FaceTime', '📹', '#55C96B'],
  ['Calendar', '📅', '#FFFFFF'],
  ['Photos', '🌈', '#FFFFFF'],
  ['Camera', '📷', '#888888'],
  ['Mail', '✉️', '#1688E8'],
  ['Clock', '🕒', '#222222'],
  ['Maps', '🗺️', '#FFFFFF'],
  ['Weather', '🌤️', '#42A5F5'],
  ['Settings', '⚙️', '#888888'],
  ['Notes', '📝', '#F6D64A'],
  ['App Store', '🅰️', '#1688E8'],
  ['Music', '🎵', '#FA4168']
];

export default function App() {
  const [locked, setLocked] = useState(true);
  const [control, setControl] = useState(false);
  const [opened, setOpened] = useState('');
  const [time, setTime] = useState(new Date());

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

  const openApp = (name) => {
    setOpened(name);
  };

  return (
    <View style={styles.container}>
      <StatusBar hidden />

      {locked ? (
        <Pressable
          style={styles.lock}
          onPress={() => setLocked(false)}
        >
          <View style={styles.status}>
            <Text style={styles.white}>9:41</Text>
            <Text style={styles.white}>●  Wi-Fi  ▰</Text>
          </View>

          <View style={styles.lockContent}>
            <Text style={styles.lockDate}>{date}</Text>
            <Text style={styles.lockTime}>{clock}</Text>
            <Text style={styles.lockHint}>
              Нажмите, чтобы разблокировать
            </Text>
          </View>

          <View style={styles.lockBottom}>
            <Text style={styles.bottomIcon}>🔦</Text>
            <Text style={styles.bottomIcon}>📷</Text>
          </View>
          <View style={styles.homeIndicator} />
        </Pressable>
      ) : control ? (
        <View style={styles.controlScreen}>
          <View style={styles.controlHeader}>
            <Text style={styles.controlTitle}>Пункт управления</Text>
            <Pressable onPress={() => setControl(false)}>
              <Text style={styles.white}>Закрыть ✕</Text>
            </Pressable>
          </View>

          <View style={styles.controlGrid}>
            {['✈️ Самолёт', '📶 Wi-Fi', '🔵 Bluetooth', '🌙 Фокусирование',
              '🔒 Блокировка', '🔋 Энергосбережение'].map(item => (
              <Pressable key={item} style={styles.controlTile}>
                <Text style={styles.tileText}>{item}</Text>
              </Pressable>
            ))}
          </View>

          <View style={styles.controlTile}>
            <Text style={styles.tileText}>☀️ Яркость</Text>
            <View style={styles.sliderFake} />
          </View>
          <View style={styles.controlTile}>
            <Text style={styles.tileText}>🔊 Громкость</Text>
            <View style={styles.sliderFake} />
          </View>
        </View>
      ) : opened ? (
        <View style={styles.appScreen}>
          <Pressable onPress={() => setOpened('')}>
            <Text style={styles.back}>‹  Домой</Text>
          </Pressable>
          <Text style={styles.appTitle}>{opened}</Text>
          <Text style={styles.appDescription}>
            {opened === 'Settings'
              ? 'Настройки симулятора iOS 15.7.9'
              : `Добро пожаловать в ${opened}`}
          </Text>
          <View style={styles.appCard}>
            <Text style={styles.appDescription}>
              Это демонстрационное приложение.
            </Text>
          </View>
        </View>
      ) : (
        <View style={styles.home}>
          <View style={styles.status}>
            <Text style={styles.white}>{clock}</Text>
            <Pressable onPress={() => setControl(true)}>
              <Text style={styles.white}>●  Wi-Fi  ▰</Text>
            </Pressable>
          </View>

          <Text style={styles.widgetDate}>{date}</Text>

          <View style={styles.widget}>
            <Text style={styles.widgetTitle}>Погода</Text>
            <Text style={styles.weather}>☀️ 18°</Text>
            <Text style={styles.widgetSmall}>Ясно</Text>
          </View>

          <ScrollView contentContainerStyle={styles.grid}>
            {apps.map(([name, emoji, color]) => (
              <Pressable
                key={name}
                style={styles.appIcon}
                onPress={() => openApp(name)}
              >
                <View style={[styles.iconBox, { backgroundColor: color }]}>
                  <Text style={styles.emoji}>{emoji}</Text>
                </View>
                <Text style={styles.appLabel}>{name}</Text>
              </Pressable>
            ))}
          </ScrollView>

          <View style={styles.dock}>
            {['📞', '🌐', '✉️', '🎵'].map((emoji, i) => (
              <Pressable
                key={i}
                style={styles.dockIcon}
                onPress={() => openApp(['Phone', 'Safari', 'Messages', 'Music'][i])}
              >
                <Text style={styles.dockEmoji}>{emoji}</Text>
              </Pressable>
            ))}
          </View>
          <View style={styles.homeIndicator} />
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#101C39'
  },
  lock: {
    flex: 1,
    backgroundColor: '#263F69',
    paddingTop: 55,
    paddingHorizontal: 25,
    justifyContent: 'space-between'
  },
  status: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 25,
    paddingTop: 12
  },
  white: {
    color: 'white',
    fontSize: 15,
    fontWeight: '600'
  },
  lockContent: {
    alignItems: 'center',
    marginBottom: 80
  },
  lockDate: {
    color: 'white',
    fontSize: 21
  },
  lockTime: {
    color: 'white',
    fontSize: 88,
    fontWeight: '200'
  },
  lockHint: {
    color: '#D5DCE9',
    marginTop: 25
  },
  lockBottom: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingBottom: 40
  },
  bottomIcon: {
    fontSize: 25
  },
  homeIndicator: {
    width: 135,
    height: 5,
    borderRadius: 10,
    backgroundColor: 'white',
    alignSelf: 'center',
    marginBottom: 9
  },
  home: {
    flex: 1,
    backgroundColor: '#344E76',
    paddingTop: 45,
    paddingHorizontal: 12
  },
  widgetDate: {
    color: 'white',
    fontSize: 19,
    fontWeight: '600',
    margin: 15
  },
  widget: {
    backgroundColor: '#FFFFFF33',
    borderRadius: 22,
    padding: 18,
    marginHorizontal: 8,
    marginBottom: 20
  },
  widgetTitle: {
    color: 'white',
    fontSize: 16
  },
  weather: {
    color: 'white',
    fontSize: 32,
    marginTop: 8
  },
  widgetSmall: {
    color: 'white'
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'flex-start',
    paddingBottom: 15
  },
  appIcon: {
    width: '25%',
    alignItems: 'center',
    marginVertical: 10
  },
  iconBox: {
    width: 57,
    height: 57,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center'
  },
  emoji: {
    fontSize: 31
  },
  appLabel: {
    color: 'white',
    fontSize: 11,
    marginTop: 5
  },
  dock: {
    backgroundColor: '#FFFFFF40',
    borderRadius: 25,
    padding: 12,
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 12
  },
  dockIcon: {
    backgroundColor: '#FFFFFF',
    borderRadius: 13,
    width: 53,
    height: 53,
    alignItems: 'center',
    justifyContent: 'center'
  },
  dockEmoji: {
    fontSize: 29
  },
  controlScreen: {
    flex: 1,
    backgroundColor: '#202B3B',
    paddingTop: 65,
    paddingHorizontal: 20
  },
  controlHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 25
  },
  controlTitle: {
    color: 'white',
    fontSize: 22,
    fontWeight: 'bold'
  },
  controlGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12
  },
  controlTile: {
    backgroundColor: '#FFFFFF30',
    borderRadius: 20,
    padding: 20,
    marginBottom: 15
  },
  tileText: {
    color: 'white',
    fontSize: 16
  },
  sliderFake: {
    height: 9,
    width: 220,
    backgroundColor: '#FFFFFF90',
    borderRadius: 10,
    marginTop: 15
  },
  appScreen: {
    flex: 1,
    backgroundColor: '#F2F2F7',
    paddingTop: 65,
    paddingHorizontal: 22
  },
  back: {
    color: '#1688E8',
    fontSize: 18
  },
  appTitle: {
    fontSize: 30,
    fontWeight: 'bold',
    marginTop: 35,
    color: '#111'
  },
  appDescription: {
    fontSize: 16,
    color: '#555',
    marginTop: 15
  },
  appCard: {
    backgroundColor: 'white',
    borderRadius: 15,
    padding: 20,
    marginTop: 25
  }
});
