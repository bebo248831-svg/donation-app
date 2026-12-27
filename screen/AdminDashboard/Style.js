import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F7F9FC',
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 15,
    paddingBottom: 35,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 30,
  },
  greeting: {
    fontSize: 14,
    color: '#8792A5',
    marginBottom: 5,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: '800',
    color: '#18243A',
  },
  profileButton: {
    width: 46,
    height: 46,
    borderRadius: 16,
    backgroundColor: '#E7EEFF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  profileInitial: {
    fontSize: 19,
    fontWeight: '700',
    color: '#477BEB',
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
    marginTop: 8,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#18243A',
  },
  period: {
    fontSize: 12,
    color: '#8792A5',
    backgroundColor: '#FFFFFF',
    paddingVertical: 7,
    paddingHorizontal: 12,
    borderRadius: 10,
  },
  viewAll: {
    fontSize: 13,
    color: '#477BEB',
    fontWeight: '600',
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 25,
  },
  statCard: {
    width: '48%',
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 15,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#F0F2F6',
  },
  statTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 18,
  },
  statIcon: {
    width: 38,
    height: 38,
    borderRadius: 13,
    justifyContent: 'center',
    alignItems: 'center',
  },
  statIconText: {
    fontSize: 19,
    fontWeight: '700',
  },
  statChange: {
    fontSize: 10,
    color: '#28A879',
    fontWeight: '600',
  },
  statValue: {
    fontSize: 23,
    fontWeight: '800',
    color: '#18243A',
    marginBottom: 4,
  },
  statTitle: {
    fontSize: 12,
    color: '#8792A5',
  },
  managementGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 25,
  },
  managementCard: {
    width: '48%',
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#F0F2F6',
  },
  managementIcon: {
    width: 42,
    height: 42,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 15,
  },
  managementIconText: {
    fontSize: 21,
    fontWeight: '700',
  },
  managementTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#18243A',
    marginBottom: 5,
  },
  managementSubtitle: {
    fontSize: 11,
    color: '#8792A5',
  },
  donationsCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    paddingHorizontal: 15,
    borderWidth: 1,
    borderColor: '#F0F2F6',
  },
  donationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
  },
  donationBorder: {
    borderBottomWidth: 1,
    borderBottomColor: '#F0F2F6',
  },
  donationIcon: {
    width: 40,
    height: 40,
    borderRadius: 13,
    backgroundColor: '#EAF1FF',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 11,
  },
  donationIconText: {
    fontSize: 20,
    color: '#477BEB',
  },
  donationInfo: {
    flex: 1,
  },
  donationName: {
    fontSize: 12,
    fontWeight: '700',
    color: '#18243A',
    marginBottom: 5,
  },
  donationUser: {
    fontSize: 11,
    color: '#8792A5',
  },
  donationRight: {
    alignItems: 'flex-end',
  },
  donationAmount: {
    fontSize: 12,
    fontWeight: '700',
    color: '#18243A',
    marginBottom: 5,
  },
  donationStatus: {
    fontSize: 10,
    fontWeight: '600',
  },
  completed: {
    color: '#28A879',
  },
  pending: {
    color: '#E99A45',
  },
  logoutButton: {
    marginTop: 25,
    padding: 15,
    borderRadius: 14,
    backgroundColor: '#FFF0F0',
    alignItems: 'center',
  },
  logoutText: {
    color: '#D9534F',
    fontSize: 14,
    fontWeight: '700',
  },
});

export default styles;