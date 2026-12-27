import React, { useEffect, useState } from 'react';

import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  TextInput,
  ActivityIndicator,
  Alert,
} from 'react-native';

import firestore from '@react-native-firebase/firestore';

import styles from './ReportsStyle';

const ReportsManagement = ({ navigation }) => {
  const [reports, setReports] = useState([]);
  const [search, setSearch] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('All');

  const [loading, setLoading] = useState(true);

  // Fetch reports from Firestore
  const fetchReports = async () => {
    try {
      setLoading(true);

      const snapshot = await firestore()
        .collection('donationTransactions')
        .get();

      const reportsData = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data(),
      }));

      setReports(reportsData);

    } catch (error) {
      console.log('Fetch reports error:', error);
      Alert.alert('Error', 'Could not load donation reports.');
    } finally {
      setLoading(false);
    }
  };

  // Run fetchReports when screen opens
  useEffect(() => {
    fetchReports();
  }, []);

  // Calculate statistics
  const totalAmount = reports.reduce(
    (total, report) => total + (Number(report.amount) || 0),
    0
  );

  const completedCount = reports.filter(
    report => report.status === 'Completed'
  ).length;

  const pendingCount = reports.filter(
    report => report.status === 'Pending'
  ).length;

  // Search and filter reports
  const filteredReports = reports.filter(report => {
    const donationName = report.donationName || '';
    const donorName = report.donorName || '';

    const matchesSearch =
      donationName.toLowerCase().includes(search.toLowerCase()) ||
      donorName.toLowerCase().includes(search.toLowerCase());

    const matchesFilter =
      selectedFilter === 'All' ||
      report.status === selectedFilter;

    return matchesSearch && matchesFilter;
  });

  return (
    <ScrollView style={styles.container}>

      <TouchableOpacity
        style={styles.backButton}
        onPress={() => navigation.goBack()}
      >
        <Text style={styles.backButtonText}>
          ← Back to Dashboard
        </Text>
      </TouchableOpacity>

      <Text style={styles.title}>
        Reports Management
      </Text>

      <Text style={styles.subtitle}>
        Track donations and review their activity
      </Text>

      {loading ? (
        <ActivityIndicator size="large" color="#000" />
      ) : (
        <>
          {/* Statistics */}
          <View style={styles.statsContainer}>

            <View style={styles.statCard}>
              <Text style={styles.statLabel}>
                Total Donations
              </Text>

              <Text style={styles.statNumber}>
                {reports.length}
              </Text>
            </View>

            <View style={styles.statCard}>
              <Text style={styles.statLabel}>
                Completed
              </Text>

              <Text style={styles.statNumber}>
                {completedCount}
              </Text>
            </View>

            <View style={styles.statCard}>
              <Text style={styles.statLabel}>
                Pending
              </Text>

              <Text style={styles.statNumber}>
                {pendingCount}
              </Text>
            </View>

          </View>

          {/* Total Amount */}
          <View style={styles.amountCard}>
            <Text style={styles.amountLabel}>
              Total Donation Amount
            </Text>

            <Text style={styles.amountNumber}>
              AED {totalAmount.toLocaleString()}
            </Text>
          </View>

          {/* Search */}
          <TextInput
            style={styles.searchInput}
            placeholder="Search donation or donor..."
            value={search}
            onChangeText={setSearch}
          />

          <Text style={styles.sectionTitle}>
            Donation Reports
          </Text>

          {/* Filters */}
          <View style={styles.filtersContainer}>
            {['All', 'Completed', 'Pending'].map(filter => (
              <TouchableOpacity
                key={filter}
                style={[
                  styles.filterButton,
                  selectedFilter === filter && styles.activeFilter,
                ]}
                onPress={() => setSelectedFilter(filter)}
              >
                <Text
                  style={[
                    styles.filterText,
                    selectedFilter === filter && styles.activeFilterText,
                  ]}
                >
                  {filter}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          {/* Reports List */}
          {filteredReports.map(report => (
            <View
              key={report.id}
              style={styles.reportCard}
            >

              <View style={styles.reportHeader}>
                <Text style={styles.donationName}>
                  {report.donationName}
                </Text>

                <View
                  style={[
                    styles.statusBadge,
                    report.status === 'Completed'
                      ? styles.completedBadge
                      : styles.pendingBadge,
                  ]}
                >
                  <Text style={styles.statusText}>
                    {report.status}
                  </Text>
                </View>
              </View>

              <Text style={styles.reportInfo}>
                Donor: {report.donorName}
              </Text>

              <Text style={styles.reportInfo}>
                Date: {report.date || 'N/A'}
              </Text>

              <View style={styles.reportFooter}>
                <Text style={styles.amountText}>
                  AED {Number(report.amount) || 0}
                </Text>
              </View>

            </View>
          ))}

          {/* Empty State */}
          {filteredReports.length === 0 && (
            <Text style={styles.emptyText}>
              No reports found.
            </Text>
          )}
        </>
      )}

    </ScrollView>
  );
};

export default ReportsManagement;