import React, { useEffect, useState } from 'react';
import {
View,
Text,
ScrollView,
TouchableOpacity,
StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import firestore from '@react-native-firebase/firestore';
import auth from '@react-native-firebase/auth';

import styles from './Style';

const managementItems = [
{
title: 'Users',
subtitle: 'Manage accounts',
icon: '♙',
color: '#EAF1FF',
iconColor: '#477BEB',
},
{
title: 'Donations',
subtitle: 'Manage donations',
icon: '♡',
color: '#E9F8F1',
iconColor: '#28A879',
},
{
title: 'Categories',
subtitle: 'Manage categories',
icon: '▦',
color: '#FFF3E7',
iconColor: '#E99A45',

},
{
title: 'Reports',
subtitle: 'View activity',
icon: '▤',
color: '#F2EDFF',
iconColor: '#9270D9',
},
];

const AdminDashboard = ({ navigation }) => {
const [totalUsers, setTotalUsers] = useState(0);
const [transactions, setTransactions] = useState([]);

useEffect(() => {
  const unsubscribeUsers = firestore()
    .collection('users')
    .onSnapshot(
      snapshot => setTotalUsers(snapshot.size),
      error => console.log('users:', error),
    );

  const unsubscribeTransactions = firestore()
    .collection('donationTransactions')
    .onSnapshot(
      snapshot =>
        setTransactions(
          snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })),
        ),
      error => console.log('donationTransactions:', error),
    );

  return () => {
    unsubscribeUsers();
    unsubscribeTransactions();
  };
}, []);

const totalRaised = transactions
  .filter(item => item.status === 'Completed')
  .reduce((sum, item) => sum + (Number(item.amount) || 0), 0);

const pendingCount = transactions.filter(
  item => item.status === 'Pending',
).length;

// date is saved as "YYYY-MM-DD", so text sorting gives newest first
const recentDonations = [...transactions]
  .sort((a, b) => String(b.date || '').localeCompare(String(a.date || '')))
  .slice(0, 3);

const stats = [
  {
    title: 'Total Users',
    value: totalUsers,
    icon: '♙',
    color: '#EAF1FF',
    iconColor: '#477BEB',
  },
  {
    title: 'Donations',
    value: transactions.length,
    icon: '♡',
    color: '#E9F8F1',
    iconColor: '#28A879',
  },
  {
    title: 'Total Raised',
    value: totalRaised.toLocaleString('en-US'),
    icon: 'AED',
    color: '#FFF3E7',
    iconColor: '#E99A45',
  },
  {
    title: 'Pending',
    value: pendingCount,
    icon: '◷',
    color: '#F2EDFF',
    iconColor: '#9270D9',
    change: pendingCount > 0 ? 'Needs review' : '',
  },
];

const handleLogout = async () => {
  try {
    await auth().signOut();
    navigation.replace('Login');
  } catch (error) {
    console.log('logout:', error);
  }
};

return (
<SafeAreaView style={styles.safeArea}>
<StatusBar
backgroundColor="#F7F9FC"
barStyle="dark-content"
/>

  <ScrollView
    showsVerticalScrollIndicator={false}
    contentContainerStyle={styles.scrollContent}
  >
    {/* Header */}
    <View style={styles.header}>
      <View>
        <Text style={styles.greeting}>Welcome back 👋</Text>
        <Text style={styles.headerTitle}>Dashboard</Text>
      </View>

      <TouchableOpacity style={styles.profileButton}>
        <Text style={styles.profileInitial}>A</Text>
      </TouchableOpacity>
    </View>

    {/* Overview */}
    <View style={styles.sectionHeader}>
      <Text style={styles.sectionTitle}>Overview</Text>
      <Text style={styles.period}>All time</Text>
    </View>

    <View style={styles.statsGrid}>
      {stats.map((item, index) => (
        <View key={index} style={styles.statCard}>
          <View style={styles.statTop}>
            <View
              style={[
                styles.statIcon,
                { backgroundColor: item.color },
              ]}
            >
              <Text
                style={[
                  styles.statIconText,
                  { color: item.iconColor },
                ]}
              >
                {item.icon}
              </Text>
            </View>

            <Text style={styles.statChange}>
              {item.change}
            </Text>
          </View>

          <Text style={styles.statValue}>{item.value}</Text>
          <Text style={styles.statTitle}>{item.title}</Text>
        </View>
      ))}
    </View>

    {/* Management */}
    <View style={styles.sectionHeader}>
      <Text style={styles.sectionTitle}>Management</Text>
      <Text style={styles.viewAll}>Admin panel</Text>
    </View>

    <View style={styles.managementGrid}>
      {managementItems.map((item, index) => (
        <TouchableOpacity
          key={index}
          activeOpacity={0.8}
          
          style={styles.managementCard}
          onPress={() => {
            if(item.title === 'Categories')
            {
              navigation.navigate('CategoriesManagement')  
            }
            if (item.title === 'Donations') {
              navigation.navigate('DonationsManagement');
            }

            if (item.title === 'Users') {
              navigation.navigate('UsersManagement');
            }
            if (item.title === 'Reports') {
              navigation.navigate('ReportsManagement');
            }
          }}
        >
          <View
            style={[
              styles.managementIcon,
              { backgroundColor: item.color },
            ]}
          >
            <Text
              style={[
                styles.managementIconText,
                { color: item.iconColor },
              ]}
            >
              {item.icon}
            </Text>
          </View>

          <Text style={styles.managementTitle}>
            {item.title}
          </Text>

          <Text style={styles.managementSubtitle}>
            {item.subtitle}
          </Text>
        </TouchableOpacity>
      ))}
    </View>

    {/* Recent Donations */}







<View style={styles.sectionHeader}>
      <Text style={styles.sectionTitle}>Recent Donations</Text>
      <TouchableOpacity
        onPress={() => navigation.navigate('ReportsManagement')}
      >
        <Text style={styles.viewAll}>See all</Text>
      </TouchableOpacity>
    </View>

    <View style={styles.donationsCard}>
      {recentDonations.map((item, index) => (
        <View
          key={item.id}
          style={[
            styles.donationRow,
            index !== recentDonations.length - 1 &&
              styles.donationBorder,
          ]}
        >
          <View style={styles.donationIcon}>
            <Text style={styles.donationIconText}>♡</Text>
          </View>

          <View style={styles.donationInfo}>
            <Text style={styles.donationName}>
              {item.donationName}
            </Text>

            <Text style={styles.donationUser}>
              {item.donorName}
            </Text>
          </View>

          <View style={styles.donationRight}>
            <Text style={styles.donationAmount}>
              {item.amount} AED
            </Text>

            <Text
              style={[
                styles.donationStatus,
                item.status === 'Completed'
                  ? styles.completed
                  : styles.pending,
              ]}
            >
              {item.status}
            </Text>
          </View>
        </View>
      ))}
    </View>

    {/* Logout */}
    <TouchableOpacity
      style={styles.logoutButton}
      onPress={handleLogout}
    >
      <Text style={styles.logoutText}>Log out</Text>
    </TouchableOpacity>
  </ScrollView>
</SafeAreaView>
);
};

export default AdminDashboard;