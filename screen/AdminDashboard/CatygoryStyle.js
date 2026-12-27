import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F7F9FC',
    paddingHorizontal: 20,
    paddingTop: 30,
  },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 25,
  },

  title: {
    fontSize: 25,
    fontWeight: '800',
    color: '#18243A',
  },
  backButton: {
    alignSelf: 'flex-start',
    paddingVertical: 10,
    paddingHorizontal: 5,
    marginBottom: 10,
    fontSize: 16,
  },
  
  backButtonText: {
    color: '#477BEB',
    fontSize: 40,
    fontWeight: '600',
  },

  subtitle: {
    fontSize: 13,
    color: '#8792A5',
    marginTop: 5,
  },

  addButton: {
    backgroundColor: '#477BEB',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 12,
  },

  addButtonText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '700',
  },

  loader: {
    marginTop: 50,
  },

  listContent: {
    paddingBottom: 30,
  },

  categoryCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: '#F0F2F6',
  },

  categoryInfo: {
    flex: 1,
    paddingRight: 10,
  },

  categoryName: {
    fontSize: 16,
    fontWeight: '700',
    color: '#18243A',
    marginBottom: 5,
  },

  categoryDescription: {
    fontSize: 12,
    color: '#8792A5',
    marginBottom: 7,
  },

  categoryId: {
    fontSize: 11,
    color: '#A0A8B5',
    marginBottom: 7,
  },

  status: {
    fontSize: 11,
    fontWeight: '700',
  },

  activeStatus: {
    color: '#28A879',
  },

  inactiveStatus: {
    color: '#D9534F',
  },

  editButton: {
    backgroundColor: '#EAF1FF',
    paddingHorizontal: 15,
    paddingVertical: 9,
    borderRadius: 10,
  },

  editButtonText: {
    color: '#477BEB',
    fontSize: 12,
    fontWeight: '700',
  },

  emptyText: {
    textAlign: 'center',
    color: '#8792A5',
    marginTop: 50,
    fontSize: 14,
  },

  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'center',
    padding: 20,
  },

  modalContent: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 22,
  },

  modalTitle: {
    fontSize: 21,
    fontWeight: '800',
    color: '#18243A',
    marginBottom: 22,
  },

  inputLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: '#18243A',
    marginBottom: 8,
  },

  input: {
    backgroundColor: '#F7F9FC',
    borderWidth: 1,
    borderColor: '#E9EDF3',
    borderRadius: 11,
    paddingHorizontal: 13,
    paddingVertical: 12,
    fontSize: 13,
    color: '#18243A',
    marginBottom: 15,
  },

  activeRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },

  saveButton: {
    backgroundColor: '#477BEB',
    padding: 14,
    borderRadius: 12,
    alignItems: 'center',
  },

  saveButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
  },

  cancelButton: {
    padding: 13,
    alignItems: 'center',
    marginTop: 5,
  },

  cancelButtonText: {
    color: '#8792A5',
    fontSize: 13,
    fontWeight: '600',
  },
});

export default styles;