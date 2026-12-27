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

  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#202A44',
    marginBottom: 6,
  },

  subtitle: {
    fontSize: 14,
    color: '#8A91A5',
    marginBottom: 22,
  },

  statsCard: {
    backgroundColor: '#477BEB',
    padding: 22,
    borderRadius: 16,
    marginBottom: 22,
  },

  statsLabel: {
    color: '#FFFFFF',
    fontSize: 15,
    marginBottom: 8,
  },

  statsNumber: {
    color: '#FFFFFF',
    fontSize: 32,
    fontWeight: 'bold',
  },

  searchInput: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    paddingHorizontal: 15,
    paddingVertical: 13,
    fontSize: 14,
    borderWidth: 1,
    borderColor: '#E8EAF0',
    marginBottom: 22,
    color: '#202A44',
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#202A44',
    marginBottom: 14,
  },

  userCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 16,
    marginBottom: 13,
    borderWidth: 1,
    borderColor: '#EEF0F5',
    elevation: 2,
    shadowColor: '#000000',
    shadowOpacity: 0.04,
    shadowRadius: 5,
    shadowOffset: { width: 0, height: 2 },
  },

  userInfo: {
    marginBottom: 14,
  },

  userName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#202A44',
    marginBottom: 5,
  },

  userEmail: {
    fontSize: 13,
    color: '#777F92',
    marginBottom: 6,
  },

  userDate: {
    fontSize: 12,
    color: '#A0A6B5',
  },

  cardActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  roleBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },

  adminBadge: {
    backgroundColor: '#F1E8FF',
  },

  userBadge: {
    backgroundColor: '#E8F1FF',
  },

  roleText: {
    fontSize: 11,
    fontWeight: 'bold',
    color: '#477BEB',
  },

  detailsButton: {
    backgroundColor: '#477BEB',
    paddingHorizontal: 18,
    paddingVertical: 9,
    borderRadius: 9,
  },

  detailsButtonText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '600',
  },

  emptyText: {
    textAlign: 'center',
    color: '#8A91A5',
    fontSize: 14,
    marginTop: 25,
  },

  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.45)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },

  modalContent: {
    backgroundColor: '#FFFFFF',
    width: '100%',
    borderRadius: 18,
    padding: 22,
  },

  modalTitle: {
    fontSize: 21,
    fontWeight: 'bold',
    color: '#202A44',
    marginBottom: 20,
  },

  detailText: {
    fontSize: 14,
    color: '#555E72',
    marginBottom: 13,
  },

  closeButton: {
    backgroundColor: '#477BEB',
    padding: 13,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 12,
  },

  closeButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: 'bold',
  },
});

export default styles;