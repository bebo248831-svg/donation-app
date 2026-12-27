import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TextInput,
  TouchableOpacity,
  Modal,
  ActivityIndicator,
  Alert,
} from 'react-native';

import firestore from '@react-native-firebase/firestore';
import auth from '@react-native-firebase/auth';

import styles from './UserManagementStyle';

const UsersManagement = ({ navigation }) => {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState('');
  const [selectedUser, setSelectedUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [updatingRole, setUpdatingRole] = useState(false);

  const currentUserId = auth().currentUser?.uid;

  // Format date
  const formatDate = timestamp => {
    if (!timestamp) {
      return 'Not available';
    }

    const date = timestamp.toDate
      ? timestamp.toDate()
      : new Date(timestamp);

    return date.toLocaleDateString();
  };

  // Fetch users from Firestore
  const fetchUsers = async () => {
    try {
      setLoading(true);

      const snapshot = await firestore()
        .collection('users')
        .get();

      const usersData = snapshot.docs.map(doc => {
        const data = doc.data();

        return {
          id: doc.id,
          fullName: data.fullName || 'No name',
          email: data.email || 'No email',
          role: data.role || 'user',
          createdAt: formatDate(data.createdAt),
        };
      });

      setUsers(usersData);
    } catch (error) {
      Alert.alert('Error', error.message);
    } finally {
      setLoading(false);
    }
  };

  // Fetch users when screen opens
  useEffect(() => {
    fetchUsers();
  }, []);

  // Change user role
  const changeUserRole = user => {
    if (user.id === currentUserId) {
      Alert.alert(
        'Not Allowed',
        'You cannot change your own role.'
      );
      return;
    }

    const newRole = user.role === 'admin' ? 'user' : 'admin';

    Alert.alert(
      'Change User Role',
      `Are you sure you want to change ${user.fullName} from ${user.role} to ${newRole}?`,
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Confirm',
          onPress: async () => {
            try {
              setUpdatingRole(true);

              await firestore()
                .collection('users')
                .doc(user.id)
                .update({
                  role: newRole,
                });

              setUsers(previousUsers =>
                previousUsers.map(item =>
                  item.id === user.id
                    ? { ...item, role: newRole }
                    : item
                )
              );

              if (selectedUser?.id === user.id) {
                setSelectedUser({
                  ...selectedUser,
                  role: newRole,
                });
              }

              Alert.alert(
                'Success',
                `User role changed to ${newRole} successfully.`
              );
            } catch (error) {
              Alert.alert('Error', error.message);
            } finally {
              setUpdatingRole(false);
            }
          },
        },
      ]
    );
  };

  // Search users
  const filteredUsers = users.filter(user =>
    user.fullName.toLowerCase().includes(search.toLowerCase()) ||
    user.email.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <ScrollView style={styles.container}>
      {/* Back Button */}
      <TouchableOpacity
        style={styles.backButton}
        onPress={() => navigation.goBack()}
      >
        <Text style={styles.backButtonText}>
          ← Back to Dashboard
        </Text>
      </TouchableOpacity>

      {/* Header */}
      <Text style={styles.title}>
        Users Management
      </Text>

      <Text style={styles.subtitle}>
        View and manage registered users
      </Text>

      {/* Total Users */}
      <View style={styles.statsCard}>
        <Text style={styles.statsLabel}>
          Total Users
        </Text>

        <Text style={styles.statsNumber}>
          {users.length}
        </Text>
      </View>

      {/* Search */}
      <TextInput
        style={styles.searchInput}
        placeholder="Search by name or email..."
        value={search}
        onChangeText={setSearch}
      />

      {/* Users List Title */}
      <Text style={styles.sectionTitle}>
        All Users ({filteredUsers.length})
      </Text>

      {/* Loading */}
      {loading ? (
        <ActivityIndicator size="large" />
      ) : (
        <>
          {/* User Cards */}
          {filteredUsers.map(user => (
            <View
              key={user.id}
              style={styles.userCard}
            >
              <View style={styles.userInfo}>
                <Text style={styles.userName}>
                  {user.fullName}
                </Text>

                <Text style={styles.userEmail}>
                  {user.email}
                </Text>

                <Text style={styles.userDate}>
                  Joined: {user.createdAt}
                </Text>
              </View>

              <View style={styles.cardActions}>
                {/* Role Badge */}
                <View
                  style={[
                    styles.roleBadge,
                    user.role === 'admin'
                      ? styles.adminBadge
                      : styles.userBadge,
                  ]}
                >
                  <Text style={styles.roleText}>
                    {user.role.toUpperCase()}
                  </Text>
                </View>

                {/* Details Button */}
                <TouchableOpacity
                  style={styles.detailsButton}
                  onPress={() => setSelectedUser(user)}
                >
                  <Text style={styles.detailsButtonText}>
                    Details
                  </Text>
                </TouchableOpacity>

                {/* Change Role Button */}
                {user.id !== currentUserId && (
                  <TouchableOpacity
                    style={styles.detailsButton}
                    disabled={updatingRole}
                    onPress={() => changeUserRole(user)}
                  >
                    <Text style={styles.detailsButtonText}>
                      {user.role === 'admin'
                        ? 'Make User'
                        : 'Make Admin'}
                    </Text>
                  </TouchableOpacity>
                )}
              </View>
            </View>
          ))}

          {/* Empty Search Result */}
          {filteredUsers.length === 0 && (
            <Text style={styles.emptyText}>
              No users found.
            </Text>
          )}
        </>
      )}

      {/* User Details Modal */}
      <Modal
        visible={selectedUser !== null}
        transparent
        animationType="fade"
        onRequestClose={() => setSelectedUser(null)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>
              User Details
            </Text>

            {selectedUser && (
              <>
                <Text style={styles.detailText}>
                  Name: {selectedUser.fullName}
                </Text>

                <Text style={styles.detailText}>
                  Email: {selectedUser.email}
                </Text>

                <Text style={styles.detailText}>
                  Role: {selectedUser.role}
                </Text>

                <Text style={styles.detailText}>
                  Joined: {selectedUser.createdAt}
                </Text>
              </>
            )}

            <TouchableOpacity
              style={styles.closeButton}
              onPress={() => setSelectedUser(null)}
            >
              <Text style={styles.closeButtonText}>
                Close
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </ScrollView>
  );
};

export default UsersManagement;