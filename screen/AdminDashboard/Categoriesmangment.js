import React, { useEffect, useState } from 'react';

import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  Modal,
  ActivityIndicator,
  Alert,
  Switch,
} from 'react-native';

import firestore from '@react-native-firebase/firestore';

import styles from './CatygoryStyle';

const CategoriesManagement = ({ navigation }) => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [modalVisible, setModalVisible] = useState(false);
  const [editingCategory, setEditingCategory] = useState(null);

  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [isActive, setIsActive] = useState(true);

  // Fetch categories from Firestore
  const fetchCategories = async () => {
    try {
      setLoading(true);

      const snapshot = await firestore()
        .collection('categories')
        .orderBy('categoryId', 'asc')
        .get();

      const data = snapshot.docs.map(doc => ({
        documentId: doc.id,
        ...doc.data(),
      }));

      setCategories(data);

    } catch (error) {
      Alert.alert('Error', error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  // Open Add Modal
  const openAddModal = () => {
    setEditingCategory(null);
    setName('');
    setDescription('');
    setImageUrl('');
    setIsActive(true);
    setModalVisible(true);
  };

  // Open Edit Modal
  const openEditModal = category => {
    setEditingCategory(category);

    setName(category.name || '');
    setDescription(category.description || '');
    setImageUrl(category.imageUrl || '');
    setIsActive(category.isActive ?? true);

    setModalVisible(true);
  };

  // Save Category
  const saveCategory = async () => {
    if (!name.trim()) {
      Alert.alert('Required', 'Please enter category name');
      return;
    }

    try {
      setSaving(true);

      if (editingCategory) {
        // Update existing category
        await firestore()
          .collection('categories')
          .doc(editingCategory.documentId)
          .update({
            name: name.trim(),
            description: description.trim(),
            imageUrl: imageUrl.trim(),
            isActive: isActive,
          });

      } else {
        // Add new category
        const snapshot = await firestore()
          .collection('categories')
          .get();

        const maxId = snapshot.docs.reduce((max, doc) => {
          const currentId = Number(doc.data().categoryId) || 0;
          return Math.max(max, currentId);
        }, 0);

        await firestore()
          .collection('categories')
          .add({
            categoryId: maxId + 1,
            name: name.trim(),
            description: description.trim(),
            imageUrl: imageUrl.trim(),
            isActive: isActive,
            createdAt: firestore.FieldValue.serverTimestamp(),
          });
      }

      setModalVisible(false);
      setEditingCategory(null);

      await fetchCategories();

      Alert.alert(
        'Success',
        editingCategory
          ? 'Category updated successfully'
          : 'Category added successfully'
      );

    } catch (error) {
      Alert.alert('Error', error.message);
    } finally {
      setSaving(false);
    }
  };

  // Render Category
  const renderCategory = ({ item }) => (
    <View style={styles.categoryCard}>

      <View style={styles.categoryInfo}>
        <Text style={styles.categoryName}>
          {item.name}
        </Text>

        <Text style={styles.categoryDescription}>
          {item.description || 'No description'}
        </Text>

        <Text style={styles.categoryId}>
          Category ID: {item.categoryId}
        </Text>

        <Text
          style={[
            styles.status,
            item.isActive
              ? styles.activeStatus
              : styles.inactiveStatus,
          ]}
        >
          {item.isActive ? 'Active' : 'Inactive'}
        </Text>
      </View>

      <TouchableOpacity
        style={styles.editButton}
        onPress={() => openEditModal(item)}
      >
        <Text style={styles.editButtonText}>
          Edit
        </Text>
      </TouchableOpacity>

    </View>
  );

  return (
    <View style={styles.container}>

      {/* Back Button */}
      <TouchableOpacity
        style={styles.backButton}
        activeOpacity={0.7}
        onPress={() => navigation.goBack()}
      >
        <Text style={styles.backButtonText}>
          ←
        </Text>
      </TouchableOpacity>

      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.title}>
            Categories
          </Text>

          <Text style={styles.subtitle}>
            Manage your donation categories
          </Text>
        </View>

        <TouchableOpacity
          style={styles.addButton}
          onPress={openAddModal}
        >
          <Text style={styles.addButtonText}>
            + Add
          </Text>
        </TouchableOpacity>
      </View>

      {/* Categories List */}
      {loading ? (
        <ActivityIndicator
          size="large"
          color="#477BEB"
          style={styles.loader}
        />
      ) : (
        <FlatList
          data={categories}
          keyExtractor={item => item.documentId}
          renderItem={renderCategory}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.listContent}
          ListEmptyComponent={
            <Text style={styles.emptyText}>
              No categories found.
            </Text>
          }
        />
      )}

      {/* Add / Edit Modal */}
      <Modal
        visible={modalVisible}
        transparent
        animationType="slide"
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>

            <Text style={styles.modalTitle}>
              {editingCategory
                ? 'Edit Category'
                : 'Add Category'}
            </Text>

            <Text style={styles.inputLabel}>
              Category Name
            </Text>

            <TextInput
              style={styles.input}
              placeholder="Enter category name"
              value={name}
              onChangeText={setName}
            />

            <Text style={styles.inputLabel}>
              Description
            </Text>

            <TextInput
              style={styles.input}
              placeholder="Enter description"
              value={description}
              onChangeText={setDescription}
            />

            <Text style={styles.inputLabel}>
              Image URL
            </Text>

            <TextInput
              style={styles.input}
              placeholder="Enter image URL"
              value={imageUrl}
              onChangeText={setImageUrl}
              autoCapitalize="none"
            />

            <View style={styles.activeRow}>
              <Text style={styles.inputLabel}>
                Active
              </Text>

              <Switch
                value={isActive}
                onValueChange={setIsActive}
                trackColor={{
                  false: '#D5D9E0',
                  true: '#A9C4FF',
                }}
                thumbColor={
                  isActive ? '#477BEB' : '#FFFFFF'
                }
              />
            </View>

            <TouchableOpacity
              style={styles.saveButton}
              onPress={saveCategory}
              disabled={saving}
            >
              {saving ? (
                <ActivityIndicator color="#FFFFFF" />
              ) : (
                <Text style={styles.saveButtonText}>
                  {editingCategory
                    ? 'Save Changes'
                    : 'Add Category'}
                </Text>
              )}
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.cancelButton}
              onPress={() => setModalVisible(false)}
              disabled={saving}
            >
              <Text style={styles.cancelButtonText}>
                Cancel
              </Text>
            </TouchableOpacity>

          </View>
        </View>
      </Modal>

    </View>
  );
};

export default CategoriesManagement;