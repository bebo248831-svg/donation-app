
import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F7F8FC',
    padding: 20,
  },

  backButton: {
    alignSelf: 'flex-start',
    paddingVertical: 10,
    marginBottom: 15,
  },

  backButtonText: {
    color: '#477BEB',
    fontSize: 16,
    fontWeight: '600',
  },

  header: {
    marginBottom: 25,
  },

  title: {
    fontSize: 25,
    fontWeight: 'bold',
    color: '#20243A',
  },

  subtitle: {
    fontSize: 14,
    color: '#888',
    marginTop: 6,
  },

  summary: {
    backgroundColor: '#477BEB',
    borderRadius: 15,
    padding: 20,
    marginBottom: 20,
  },

  summaryLabel: {
    color: '#FFFFFF',
    fontSize: 15,
  },

  summaryNumber: {
    color: '#FFFFFF',
    fontSize: 30,
    fontWeight: 'bold',
    marginTop: 8,
  },

  addButton: {
    backgroundColor: '#27AE60',
    padding: 15,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 25,
  },

  addButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },

  sectionHeader: {
    marginBottom: 15,
  },

  sectionTitle: {
    fontSize: 19,
    fontWeight: 'bold',
    color: '#20243A',
  },

  donationCard: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 12,
    marginBottom: 15,
    elevation: 2,
  },

  donationImage: {
    width: 95,
    height: 110,
    borderRadius: 10,
  },

  donationInfo: {
    flex: 1,
    marginLeft: 12,
    justifyContent: 'center',
  },

  donationName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#20243A',
  },

  description: {
    fontSize: 12,
    color: '#888',
    marginTop: 5,
  },

  category: {
    fontSize: 12,
    color: '#477BEB',
    marginTop: 7,
  },

  price: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#27AE60',
    marginTop: 6,
  },

  actions: {
    flexDirection: 'row',
    marginTop: 10,
    gap: 8,
  },

  editButton: {
    backgroundColor: '#477BEB',
    paddingVertical: 7,
    paddingHorizontal: 16,
    borderRadius: 7,
  },

  deleteButton: {
    backgroundColor: '#E74C3C',
    paddingVertical: 7,
    paddingHorizontal: 16,
    borderRadius: 7,
  },

  actionText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: 'bold',
  },

  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
  },

  modalScroll: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: 20,
  },

  modalContent: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 20,
  },

  modalTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#20243A',
    marginBottom: 20,
  },

  inputLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#20243A',
    marginBottom: 7,
    marginTop: 12,
  },

  input: {
    backgroundColor: '#F7F8FC',
    borderWidth: 1,
    borderColor: '#E2E5EF',
    borderRadius: 10,
    padding: 12,
    fontSize: 14,
    color: '#20243A',
  },

  descriptionInput: {
    height: 85,
    textAlignVertical: 'top',
  },

  categoriesContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 5,
  },

  categoryOption: {
    borderWidth: 1,
    borderColor: '#D9DEEA',
    borderRadius: 20,
    paddingVertical: 9,
    paddingHorizontal: 13,
    marginBottom: 5,
  },

  selectedCategory: {
    backgroundColor: '#477BEB',
    borderColor: '#477BEB',
  },

  categoryOptionText: {
    color: '#555',
    fontSize: 12,
  },

  selectedCategoryText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },

  saveButton: {
    backgroundColor: '#477BEB',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 25,
  },

  saveButtonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: 'bold',
  },

  cancelButton: {
    padding: 13,
    alignItems: 'center',
    marginTop: 5,
  },

  cancelButtonText: {
    color: '#777',
    fontSize: 14,
    fontWeight: '600',
  },
});

export default styles;
