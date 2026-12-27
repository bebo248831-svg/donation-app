import React, { useEffect, useState } from 'react';

import {
  View,
  Text,
  ScrollView,
  Image,
  TouchableOpacity,
  Modal,
  TextInput,
  Alert,
  ActivityIndicator,
} from 'react-native';

import firestore from '@react-native-firebase/firestore';

import styles from './DonationStyle';

const DonationsManagement = ({ navigation }) => {
  const [donations, setDonations] = useState([]);
  const [categories, setCategories] = useState([]);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [modalVisible, setModalVisible] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [image, setImage] = useState('');
  const [price, setPrice] = useState('');
  const [categoryId, setCategoryId] = useState(null);

  // Fetch donations from Firestore
  const fetchDonations = async () => {
    try {
      setLoading(true);

      const snapshot = await firestore()
        .collection('donations')
        .get();

      const donationsData = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data(),
      }));

      setDonations(donationsData);
    } catch (error) {
      Alert.alert('Error', error.message);
    } finally {
      setLoading(false);
    }
  };

  // Fetch categories from Firestore
  const fetchCategories = async () => {
    try {
      const snapshot = await firestore()
        .collection('categories')
        .orderBy('categoryId', 'asc')
        .get();

      const categoriesData = snapshot.docs
        .map(doc => ({
          id: doc.id,
          ...doc.data(),
        }))
        .filter(category => category.isActive !== false);

      setCategories(categoriesData);
    } catch (error) {
      Alert.alert('Categories Error', error.message);
    }
  };

  // Fetch data when screen opens
  useEffect(() => {
    fetchDonations();
    fetchCategories();
  }, []);

  // Reset form
  const resetForm = () => {
    setName('');
    setDescription('');
    setImage('');
    setPrice('');
    setCategoryId(null);
    setEditingId(null);
  };

  // Open Add Modal
  const openAddModal = () => {
    resetForm();
    setModalVisible(true);
  };

  // Open Edit Modal
  const openEditModal = item => {
    setEditingId(item.id);
    setName(item.name || '');
    setDescription(item.description || '');
    setImage(item.image || '');
    setPrice(String(item.price ?? ''));
    setCategoryId(Number(item.categoryId));
    setModalVisible(true);
  };

  // Save Donation
  const saveDonation = async () => {
    if (
      !name.trim() ||
      !description.trim() ||
      !image.trim() ||
      !price.trim() ||
      categoryId === null
    ) {
      Alert.alert(
        'Missing Information',
        'Please fill in all fields.'
      );
      return;
    }

    if (!Number.isFinite(Number(price)) || Number(price) <= 0) {
      Alert.alert(
        'Invalid Price',
        'Please enter a valid price.'
      );
      return;
    }

    try {
      setSaving(true);

      const donationData = {
        name: name.trim(),
        description: description.trim(),
        image: image.trim(),
        price: price.trim(),
        categoryId: Number(categoryId),
      };

      if (editingId) {
        // Update existing donation
        await firestore()
          .collection('donations')
          .doc(editingId)
          .update({
            ...donationData,
            updatedAt: firestore.FieldValue.serverTimestamp(),
          });

        Alert.alert(
          'Success',
          'Donation updated successfully.'
        );
      } else {
        // Add new donation
        await firestore()
          .collection('donations')
          .add({
            ...donationData,
            createdAt: firestore.FieldValue.serverTimestamp(),
          });

        Alert.alert(
          'Success',
          'Donation added successfully.'
        );
      }

      setModalVisible(false);
      resetForm();

      await fetchDonations();
    } catch (error) {
      Alert.alert('Error', error.message);
    } finally {
      setSaving(false);
    }
  };

  // Delete Donation
  const deleteDonation = id => {
    Alert.alert(
      'Delete Donation',
      'Are you sure you want to delete this donation?',
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            try {
              await firestore()
                .collection('donations')
                .doc(id)
                .delete();

              setDonations(previous =>
                previous.filter(item => item.id !== id)
              );

              Alert.alert(
                'Success',
                'Donation deleted successfully.'
              );
            } catch (error) {
              Alert.alert('Error', error.message);
            }
          },
        },
      ]
    );
  };

  // Get category name
  const getCategoryName = id => {
    const category = categories.find(
      item => Number(item.categoryId) === Number(id)
    );

    return category ? category.name : 'Unknown';
  };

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
      <View style={styles.header}>
        <Text style={styles.title}>
          Donations Management
        </Text>

        <Text style={styles.subtitle}>
          Manage all donation items
        </Text>
      </View>

      {/* Summary */}
      <View style={styles.summary}>
        <Text style={styles.summaryLabel}>
          Total Donations
        </Text>

        <Text style={styles.summaryNumber}>
          {donations.length}
        </Text>
      </View>

      {/* Add Button */}
      <TouchableOpacity
        style={styles.addButton}
        onPress={openAddModal}
      >
        <Text style={styles.addButtonText}>
          + Add Donation
        </Text>
      </TouchableOpacity>

      {/* Donations List */}
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>
          All Donations
        </Text>
      </View>

      {loading ? (
        <ActivityIndicator size="large" />
      ) : (
        <>
          {donations.map(item => (
            <View
              key={item.id}
              style={styles.donationCard}
            >

              <Image
                source={{ uri: item.image }}
                style={styles.donationImage}
              />

              <View style={styles.donationInfo}>

                <Text style={styles.donationName}>
                  {item.name}
                </Text>

                <Text style={styles.description}>
                  {item.description}
                </Text>

                <Text style={styles.category}>
                  Category: {getCategoryName(item.categoryId)}
                </Text>

                <Text style={styles.price}>
                  {item.price} AED
                </Text>

                <View style={styles.actions}>

                  <TouchableOpacity
                    style={styles.editButton}
                    onPress={() => openEditModal(item)}
                  >
                    <Text style={styles.actionText}>
                      Edit
                    </Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={styles.deleteButton}
                    onPress={() => deleteDonation(item.id)}
                  >
                    <Text style={styles.actionText}>
                      Delete
                    </Text>
                  </TouchableOpacity>

                </View>
              </View>
            </View>
          ))}

          {donations.length === 0 && (
            <Text style={styles.emptyText}>
              No donations found. Add your first donation.
            </Text>
          )}
        </>
      )}

      {/* Add / Edit Modal */}
      <Modal
        visible={modalVisible}
        transparent
        animationType="slide"
        onRequestClose={() => {
          setModalVisible(false);
          resetForm();
        }}
      >
        <View style={styles.modalOverlay}>

          <ScrollView
            keyboardShouldPersistTaps="handled"
            contentContainerStyle={styles.modalScroll}
          >
            <View style={styles.modalContent}>

              <Text style={styles.modalTitle}>
                {editingId
                  ? 'Edit Donation'
                  : 'Add New Donation'}
              </Text>

              {/* Name */}
              <Text style={styles.inputLabel}>
                Donation Name
              </Text>

              <TextInput
                style={styles.input}
                placeholder="Enter donation name"
                value={name}
                onChangeText={setName}
              />

              {/* Description */}
              <Text style={styles.inputLabel}>
                Description
              </Text>

              <TextInput
                style={[
                  styles.input,
                  styles.descriptionInput,
                ]}
                placeholder="Enter description"
                value={description}
                onChangeText={setDescription}
                multiline
              />

              {/* Image URL */}
              <Text style={styles.inputLabel}>
                Image URL
              </Text>

              <TextInput
                style={styles.input}
                placeholder="Enter image URL"
                value={image}
                onChangeText={setImage}
                autoCapitalize="none"
              />

              {/* Price */}
              <Text style={styles.inputLabel}>
                Price (AED)
              </Text>

              <TextInput
                style={styles.input}
                placeholder="Enter price"
                value={price}
                onChangeText={setPrice}
                keyboardType="numeric"
              />

              {/* Categories */}
              <Text style={styles.inputLabel}>
                Select Category
              </Text>

              <View style={styles.categoriesContainer}>

                {categories.map(category => (
                  <TouchableOpacity
                    key={category.id}
                    style={[
                      styles.categoryOption,
                      Number(categoryId) ===
                        Number(category.categoryId) &&
                        styles.selectedCategory,
                    ]}
                    onPress={() =>
                      setCategoryId(Number(category.categoryId))
                    }
                  >
                    <Text
                      style={[
                        styles.categoryOptionText,
                        Number(categoryId) ===
                          Number(category.categoryId) &&
                          styles.selectedCategoryText,
                      ]}
                    >
                      {category.name}
                    </Text>
                  </TouchableOpacity>
                ))}

              </View>

              {/* Save Button */}
              <TouchableOpacity
                style={styles.saveButton}
                onPress={saveDonation}
                disabled={saving}
              >
                <Text style={styles.saveButtonText}>
                  {saving
                    ? 'Saving...'
                    : editingId
                    ? 'Save Changes'
                    : 'Add Donation'}
                </Text>
              </TouchableOpacity>

              {/* Cancel Button */}
              <TouchableOpacity
                style={styles.cancelButton}
                disabled={saving}
                onPress={() => {
                  setModalVisible(false);
                  resetForm();
                }}
              >
                <Text style={styles.cancelButtonText}>
                  Cancel
                </Text>
              </TouchableOpacity>

            </View>
          </ScrollView>
        </View>
      </Modal>

    </ScrollView>
  );
};

export default DonationsManagement;