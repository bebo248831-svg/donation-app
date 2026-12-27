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

  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 18,
  },

  statCard: {
    backgroundColor: '#FFFFFF',
    width: '31%',
    paddingVertical: 18,
    paddingHorizontal: 8,
    borderRadius: 13,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#EEF0F5',
    elevation: 2,
    shadowColor: '#000000',
    shadowOpacity: 0.04,
    shadowRadius: 5,
    shadowOffset: { width: 0, height: 2 },
  },

  statLabel: {
    fontSize: 11,
    color: '#8A91A5',
    marginBottom: 9,
    textAlign: 'center',
  },

  statNumber: {
    fontSize: 23,
    fontWeight: 'bold',
    color: '#202A44',
  },

  amountCard: {
    backgroundColor: '#477BEB',
    padding: 22,
    borderRadius: 16,
    marginBottom: 22,
  },

  amountLabel: {
    fontSize: 14,
    color: '#FFFFFF',
    marginBottom: 9,
  },

  amountNumber: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FFFFFF',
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
    marginBottom: 15,
  },

  filtersContainer: {
    flexDirection: 'row',
    marginBottom: 18,
    gap: 9,
  },

  filterButton: {
    paddingHorizontal: 17,
    paddingVertical: 9,
    borderRadius: 20,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E8EAF0',
  },

  activeFilter: {
    backgroundColor: '#477BEB',
    borderColor: '#477BEB',
  },

  filterText: {
    fontSize: 13,
    color: '#777F92',
    fontWeight: '600',
  },

  activeFilterText: {
    color: '#FFFFFF',
  },

  reportCard: {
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

  reportHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 13,
  },

  donationName: {
    flex: 1,
    fontSize: 15,
    fontWeight: 'bold',
    color: '#202A44',
    marginRight: 8,
  },

  statusBadge: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 20,
  },

  completedBadge: {
    backgroundColor: '#E5F8EF',
  },

  pendingBadge: {
    backgroundColor: '#FFF3DF',
  },

  statusText: {
    fontSize: 11,
    fontWeight: 'bold',
    color: '#477BEB',
  },

  reportInfo: {
    fontSize: 13,
    color: '#777F92',
    marginBottom: 7,
  },

  reportFooter: {
    borderTopWidth: 1,
    borderTopColor: '#EEF0F5',
    marginTop: 10,
    paddingTop: 12,
    alignItems: 'flex-end',
  },

  amountText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#477BEB',
  },

  emptyText: {
    textAlign: 'center',
    color: '#8A91A5',
    fontSize: 14,
    marginTop: 25,
  },
});

export default styles;