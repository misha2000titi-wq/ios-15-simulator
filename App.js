
import React, { useState, useEffect } from 'react';
import {
  View, Text, Pressable, StyleSheet,
  StatusBar, ScrollView
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { BlurView } from 'expo-blur';

const applications = [
  { name: 'FaceTime', icon: '◉', color: '#58C878' },
  { name: 'Календарь', icon: '31', color: '#FFFFFF', dark: true },
  { name: 'Фото', icon: '✿', color: '#FFFFFF', dark: true },
  { name: 'Камера', icon: '▣', color: '#555966' },
  { name: 'Почта', icon: '✉', color: '#1689E8' },
  { name: 'Часы', icon: '◷', color: '#FFFFFF', dark: true },
  { name: 'Карты', icon: '⌖', color: '#FFFFFF', dark: true },
  { name: 'Погода', icon: '☀', color: '#55A9EF' },
  { name: 'Настройки', icon: '⚙', color: '#9299A5' },
  { name: 'Заметки', icon: '▤', color: '#F6D65A', dark: true },
  { name: 'App Store', icon: 'A', color: '#1689E8' },
  { name: 'Музыка', icon: '♫', color: '#F34D72' }
];

export default function App() {
  const [locked, setLocked] = useState(true);
  const [control, setControl] = useState(false);
  const [opened, setOpened] = useState(null);
  const [time, setTime] = useState(new Date());
  const [toggles, setToggles] = useState({
    wifi: true,
    bluetooth: true,
    airplane: false,
    focus: false
  });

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

  const toggle = (key) => {
    setToggles(old => ({ ...old, [key]: !old[key] }));
  };

  const goHome = () => {
    setOpened(null);
    setControl(false);
  };

  const renderIcon = (app) => (
    <Pressable
      key={app.name}
      style={styles.app}
      onPress={() => setOpened(app.name)}
    >
      <View style={[
        styles.icon,
        { backgroundColor: app.color }
      ]}>
        <Text style={[
          styles.iconText,
          app.dark && { color: '#20232B' }
        ]}>
          {app.icon}
        </Text>
      </View>
      <Text style={styles.appName}>{app.name}</Text>
    </Pressable>
  );

  const renderToggle = (key, title, symbol) => (
    <Pressable
      key={key}
      style={[
        styles.toggle,
        toggles[key] && styles.toggleActive
      ]}
      onPress={() => toggle(key)}
    >
      <Text style={styles.toggleSymbol}>{symbol}</Text>
      <Text style={styles.toggleTitle}>{title}</Text>
      <Text style={styles.toggleState}>
        {toggles[key] ? 'Включено' : 'Выключено'}
      </Text>
    </Pressable>
  );

  return (
    <View style={styles.container}>
      <StatusBar hidden />

      {locked ? (
        <LinearGradient
          colors={['#284D77', '#5489A6', '#162F50']}
          style={styles.full}
        >
          <View style={styles.status}>
            <Text style={styles.statusText}>●  Wi-Fi</Text>
            <Text style={styles.statusText}>▰</Text>
          </View>

          <Pressable
            style={styles.lockContent}
            onPress={() => setLocked(false)}
          >
            <Text style={styles.lockDate}>{date}</Text>
            <Text style={styles.lockTime}>{clock}</Text>
            <Text style={styles.unlock}>
              Нажмите, чтобы открыть
            </Text>
          </Pressable>

          <View style={styles.lockBottom}>
            <View style={styles.lockButton}>
              <Text style={styles.lockButtonText}>⌁</Text>
            </View>
            <View style={styles.lockButton}>
              <Text style={styles.lockButtonText}>▣</Text>
            </View>
          </View>

          <View style={styles.indicator} />
        </LinearGradient>
      ) : control ? (
        <LinearGradient
          colors={['#263D58', '#101C30']}
          style={styles.controlScreen}
        >
          <View style={styles.controlHeader}>
            <Text style={styles.controlHeading}>
              Пункт управления
            </Text>
            <Pressable onPress={() => setControl(false)}>
              <Text style={styles.close}>Закрыть ✕</Text>
            </Pressable>
          </View>

          <View style={styles.toggleGrid}>
            {renderToggle('airplane', 'Авиарежим', '✈')}
            {renderToggle('wifi', 'Wi-Fi', '◉')}
            {renderToggle('bluetooth', 'Bluetooth', 'ᛒ')}
            {renderToggle('focus', 'Фокусирование', '☾')}
          </View>

          <View style={styles.controlCard}>
            <Text style={styles.cardTitle}>Яркость</Text>
            <Text style={styles.slider}>━━━━━━━━━━━━</Text>
            <Text style={styles.cardTitle}>Громкость</Text>
            <Text style={styles.slider}>━━━━━━━━━━━━</Text>
          </View>

          <View style={styles.controlCard}>
            <Text style={styles.cardTitle}>Не исполняется</Text>
            <Text style={styles.muted}>Музыка и аудио</Text>
          </View>

          <View style={styles.indicator} />
        </LinearGradient>
      ) : opened ? (
        <View style={styles.appScreen}>
          <View style={styles.appTop}>
            <Pressable onPress={goHome}>
              <Text style={styles.back}>‹  Домой</Text>
            </Pressable>
          </View>

          <Text style={styles.openedTitle}>{opened}</Text>

          <View style={styles.appCard}>
            <Text style={styles.cardTitle}>
              {opened === 'Настройки'
                ? 'Настройки симулятора'
                : `Приложение «${opened}»`}
            </Text>
            <Text style={styles.muted}>
              iOS 15.7.9 Simulator
            </Text>
          </View>

          {opened === 'Настройки' && (
            <>
              {['Основные', 'Экран и яркость', 'Обои',
                'Уведомления', 'Звуки', 'Конфиденциальность'].map(item => (
                <Pressable
                  key={item}
                  style={styles.settingRow}
                >
                  <Text style={styles.settingText}>{item}</Text>
                  <Text style={styles.settingArrow}>›</Text>
                </Pressable>
              ))}
            </>
          )}

          <View style={styles.indicatorDark} />
        </View>
      ) : (
        <LinearGradient
          colors={['#244B75', '#507A9B', '#203E67']}
          style={styles.home}
        >
          <View style={styles.status}>
            <Text style={styles.statusText}>{clock}</Text>
            <Pressable onPress={() => setControl(true)}>
              <Text style={styles.statusText}>●  Wi-Fi  ▰</Text>
            </Pressable>
          </View>

          <Text style={styles.homeDate}>{date}</Text>

          <BlurView intensity={35} tint="light" style={styles.weatherWidget}>
            <View>
              <Text style={styles.widgetLocation}>Моя погода</Text>
              <Text style={styles.temperature}>18°</Text>
              <Text style={styles.widgetDescription}>Ясно</Text>
            </View>
            <Text style={styles.sun}>☀</Text>
          </BlurView>

          <ScrollView
            style={styles.applicationList}
            contentContainerStyle={styles.applicationGrid}
          >
            {applications.map(renderIcon)}
          </ScrollView>

          <BlurView intensity={45} tint="light" style={styles.dock}>
            {[
              { name: 'Телефон', icon: '☎', color: '#55C878' },
              { name: 'Safari', icon: '◎', color: '#1689E8' },
              { name: 'Сообщения', icon: '●', color: '#55C878' },
              { name: 'Музыка', icon: '♫', color: '#F34D72' }
            ].map(app => (
              <Pressable
                key={app.name}
                onPress={() => setOpened(app.name)}
                style={[styles.dockIcon, { backgroundColor: app.color }]}
              >
                <Text style={styles.dockSymbol}>{app.icon}</Text>
              </Pressable>
            ))}
          </BlurView>

          <View style={styles.indicator} />
        </LinearGradient>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#182D4A' },
  full: { flex: 1, justifyContent: 'space-between', paddingTop: 55 },
  status: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 28,
    paddingTop: 12
  },
  statusText: { color: 'white', fontSize: 15, fontWeight: '600' },
  lockContent: { alignItems: 'center', marginBottom: 80 },
  lockDate: { color: 'white', fontSize: 21, textTransform: 'capitalize' },
  lockTime: {
    color: 'white',
    fontSize: 88,
    fontWeight: '200',
    letterSpacing: -4
  },
  unlock: { color: '#FFFFFFBB', marginTop: 25, fontSize: 14 },
  lockBottom: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 35,
    paddingBottom: 35
  },
  lockButton: {
    width: 48,
    height: 48,
    borderRadius: 30,
    backgroundColor: '#FFFFFF35',
    alignItems: 'center',
    justifyContent: 'center'
  },
  lockButtonText: { color: 'white', fontSize: 24 },
  indicator: {
    width: 135,
    height: 5,
    borderRadius: 5,
    backgroundColor: 'white',
    alignSelf: 'center',
    marginBottom: 9
  },
  home: { flex: 1, paddingTop: 45, paddingHorizontal: 12 },
  homeDate: {
    color: 'white',
    fontSize: 19,
    fontWeight: '600',
    margin: 15,
    textTransform: 'capitalize'
  },
  weatherWidget: {
    borderRadius: 22,
    padding: 17,
    marginHorizontal: 7,
    marginBottom: 20,
    overflow: 'hidden',
    flexDirection: 'row',
    justifyContent: 'space-between'
  },
  widgetLocation: { color: 'white', fontSize: 14 },
  temperature: { color: 'white', fontSize: 36, fontWeight: '300' },
  widgetDescription: { color: 'white', fontSize: 13 },
  sun: { color: '#FFD65A', fontSize: 55, alignSelf: 'center' },
  applicationList: { flex: 1 },
  applicationGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'flex-start',
    paddingBottom: 10
  },
  app: { width: '25%', alignItems: 'center', marginVertical: 11 },
  icon: {
    width: 59,
    height: 59,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center'
  },
  iconText: { color: 'white', fontSize: 29, fontWeight: '500' },
  appName: { color: 'white', fontSize: 11, marginTop: 5 },
  dock: {
    borderRadius: 25,
    padding: 12,
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 10,
    overflow: 'hidden'
  },
  dockIcon: {
    width: 52,
    height: 52,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center'
  },
  dockSymbol: { color: 'white', fontSize: 28 },
  controlScreen: { flex: 1, paddingTop: 65, paddingHorizontal: 20 },
  controlHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 25
  },
  controlHeading: { color: 'white', fontSize: 21, fontWeight: 'bold' },
  close: { color: '#C8D9EE', fontSize: 14 },
  toggleGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  toggle: {
    width: '47%',
    backgroundColor: '#FFFFFF25',
    borderRadius: 20,
    padding: 15,
    minHeight: 105
  },
  toggleActive: { backgroundColor: '#2679C8' },
  toggleSymbol: { color: 'white', fontSize: 25 },
  toggleTitle: { color: 'white', fontSize: 14, marginTop: 9 },
  toggleState: { color: '#D5E1F0', fontSize: 11, marginTop: 3 },
  controlCard: {
    backgroundColor: '#FFFFFF25',
    borderRadius: 20,
    padding: 20,
    marginTop: 16
  },
  cardTitle: { color: '#20232B', fontSize: 16, fontWeight: '600' },
  slider: { color: '#DCE8F5', fontSize: 19, marginVertical: 15 },
  muted: { color: '#8C929C', marginTop: 8, fontSize: 14 },
  appScreen: { flex: 1, backgroundColor: '#F2F2F7', paddingTop: 65, paddingHorizontal: 22 },
  appTop: { marginBottom: 25 },
  back: { color: '#1689E8', fontSize: 18 },
  openedTitle: { fontSize: 32, fontWeight: 'bold', color: '#17191D', marginBottom: 25 },
  appCard: { backgroundColor: 'white', padding: 20, borderRadius: 16, marginBottom: 15 },
  settingRow: {
    backgroundColor: 'white',
    padding: 17,
    borderBottomWidth: 0.5,
    borderBottomColor: '#DDD',
    flexDirection: 'row',
    justifyContent: 'space-between'
  },
  settingText: { color: '#20232B', fontSize: 16 },
  settingArrow: { color: '#999', fontSize: 20 },
  indicatorDark: {
    width: 135,
    height: 5,
    backgroundColor: '#222',
    borderRadius: 5,
    alignSelf: 'center',
    marginTop: 'auto',
    marginBottom: 9
  }
});
