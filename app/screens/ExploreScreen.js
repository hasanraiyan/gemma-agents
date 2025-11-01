import React from 'react';
import { SafeAreaView, ScrollView, View, FlatList, StyleSheet, useColorScheme } from 'react-native';
import TopAppBar from '../components/TopAppBar';
import SearchBar from '../components/SearchBar';
import FilterChip from '../components/FilterChip';
import IdeaSection from '../components/IdeaSection';
import BottomNavBar from '../components/BottomNavBar';
import { COLORS } from '../../constants/theme/theme';

const romanticDinners = [
  { id: '1', title: 'Seaside Fine Dining', tags: ['Scenic', 'Special Occasion'], image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD2ZGqq9NBqfg-NPDdWxUMN079GsP7_c4FPynGspr_9uMdYzzJyP0Mmkh4pxD2NUi8vbDre3om7QwmQDB79Rjf1lt9dhBoPl0oreSit4TNKGai2dp2Ax0zOfFrvLy1UxqJMqrSOy79DY1j9JEBdcpUQ5QZa9WD1N24wK_2iqsO-JNy3BjzbRklJCKV1C6fLfbyHUmon4G1kDLEI_9s8F3wR1Ab1NL0KNXjDxUdrrtheNrcVSBobVzlLHNpVrKx091x4-bIoHO19Bg', isFavorite: false },
  { id: '2', title: 'Italian Cooking Class', tags: ['Indoors', 'Interactive'], image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC4TuAcv-Ks9qjJIPiyxcC42NMZ2rWgmen5RlJfQbW6ydeFAWHHEFwUSvFCt5eF5-KXI17B7vr89NEmzDtPWaOKGWkI9ZsCQvC0EpB_8tXfScLx-7By0dd0snsQHEBlqP-tc9UGqq5wIglVeFamjNHb3sX47xVb4pUvB7WkBI-HFpZdY_NoGlv9zaRz276TCF-Y5IPSqhca8e4sKXtNwbEXl_Tx2ADdHo6vs-tRwqlZPQo0YTa5ZCrzwU8nKykUjkaTwvbQh3Yo-A', isFavorite: true },
  { id: '3', title: 'Rooftop Bar Cocktails', tags: ['Chic', 'Romantic'], image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCUOjnjfFNU8NAdnCryewIvv1lcphXuxGs1-NYPG2hGsoXrqQhr0WdhoBvOJfAKaPJoCAeFQgPZezVyzP3cMHDoN4OJJnXME88l9AxhUZDrxtyC6L4_dsHT5wlvaDmRIL0i_UDrq0gP89584FqIuPrvbcUBOivFkz9_SX6TMBX9qiYfEH8i8FSpJnUxFp6i9adjihyFmiNlRc2h7N7jOQk60Q7vjWweNFp1MEY2K0ko6sZchR_0gDykXq-M31Bi6odVMvs7EclscQ', isFavorite: false },
];

const outdoorAdventures = [
  { id: '4', title: 'Stargazing Picnic', tags: ['Outdoors', 'Low Cost'], image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuApbj9yalKrHdC-hHDX90d3nSR48Cu-wWZI8towKjBUPcmwk4AHu5sjg-9D4aVwXN8QKNb3FZwq9TPuqQjhNqXf-56UpWzGZ33blsaF0jtlsntfY1KB1NCa2n_Bewlu7LY64MKPthcwT2Xrken2ZALgCD13s6jqAgepLripKAJZXlRa2LfyA8oqDBUoWso0ViMBP-I0EsE3xG8L_4i6eHWU0UpkQ7ux6vipbRHTDZa6iEo3EH0gOYJb9O39cMUHJbrGSzuu6BNqgA', isFavorite: false },
  { id: '5', title: 'Sunset Mountain Hike', tags: ['Active', 'Scenic'], image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBuuYKlKzQuJX2NzFrz1k3J-d2vgEzPZYx6rayirKdFwb6U8AuB60iGaT9Vs4lyMieiYLz6K2Z4_iHPVeuRqwn7J-uyk9G3ZCy_kbGJ4M3ZARTUwqKqiFjVmZnSIWv13UO2OOl7VRUsIH0GIJbOBNeRhLCSUNybaVYJ6Q-oBWus0l1CJPLWsTgMvR0LWkm5i9WYU4c3Ws85iYQWcp5QC9D8TrQvObEWqskNnki1ypcJCmj1IyadKGl21lyxVB9hhEnQy_KORGlvSA', isFavorite: false },
  { id: '6', title: 'Lake Kayaking', tags: ['Adventurous', 'Refreshing'], image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCPjDJagE9irHyuMGwsRwswMIPL2uUy6sI5TomNiyMUHGtLLibT83_AG8fjIY60TDviemZ1PGNfNy3ACgGwCq3EhZMWIik_S3UA5p1BCXBpVYYa2tnLSfqUNlUYgD9sI0WhN6jrdNtgVBgabZvO1cjKBtImIfl6VnGexaoUA4Q-CN8FXkxyqLarOL0td85V_-uDVZ-ni4sHMioVKvemhF-wKbU9YHINh0GpT9zb3rE2RJ-mhydgrUa382fvxTVTTD7jxiBGpU4djA', isFavorite: true },
];

const uniqueExperiences = [
    { id: '7', title: 'Hot Air Balloon Ride', tags: ['Breathtaking', 'Unforgettable'], image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDCIjXLxifckC8plSgAeWbX4d_WltznDIw5w7cIrxLwr778SUQ1DmVwZ7BEtSndLs79VJarK4RozlHCD-lOKozfO43ympeKUWsykWr26x60d-0dnwGbbp7wYH4ow5I6BiKizUVRJbS7TNRvplvk7Iya3CdXLsIWgPUCJInG6slGf_QE6jNN06TbngvynlY_32yTcwjWGFz2u2ciMWGtwg0NaqoRNRVHXqYgHGI4TcXf2c26_gE38VpoTBf5qw0dKSGJItXDwbA_fA', isFavorite: false },
    { id: '8', title: 'Visit an Art Exhibit', tags: ['Cultural', 'Inspiring'], image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAQaaDaRfStOigVlz5qc6i_8_MXhIrfPHpwRZn11UeAj-i6pdXIBsY6PlsjU33v7UROeAo7mHN46ZwLQJA48RmGdJonowfRRSPKv0XaRSgOT3S3ooBdCIZGFeteib8z_ipZa5pgcQ1p2xvB0SnJgOZCKBOu9sRSNIsYbcw7EB2CKnRuWQgTOoc8bXCDptZc37_kkBsqwDhRmjymZI4sFsGpCKMiyUpL08DUvWB6k7NnO3nvvYHnE42ZTVIR0KalJOffSqxWaraR9Q', isFavorite: false },
    { id: '9', title: 'Cozy Movie Night In', tags: ['Relaxing', 'Intimate'], image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCqkGEsoGNSbP_mDlS79I0Zbgx984Vv5V6Q0Zx1AVxJNVzHJ4YHBAgJ4t93ZUl4SBIE0EFUByE0OxFlDUkl3jWtqYv4P3thQgINr6NykFw2OZ94a96lUXAUkmYpUhKLnnP1dANgU7TszGNon3_hAs9gv3GzW9TiriXci_W-3fMBCGFsa7XtKfpW_JdxRENG70_YRE_RiNo1WhZBfJoGYzkY3A_YXJYdFVnEmo0Rof7F2e_dbnXCBhAszC7NXd9TtIGzD8flCl4oMA', isFavorite: false },
];

const filters = [
    { label: 'Filters', icon: 'tune' },
    { label: 'Price' },
    { label: 'Near Me', selected: true },
    { label: 'Popular' },
    { label: 'Newest' },
];

const ExploreScreen = () => {
  const colorScheme = useColorScheme();
  const theme = colorScheme === 'dark' ? 'dark' : 'light';
  const styles = getStyles(theme);

  return (
    <SafeAreaView style={styles.container}>
      <TopAppBar />
      <ScrollView>
        <SearchBar />
        <FlatList
          data={filters}
          renderItem={({ item }) => <FilterChip label={item.label} icon={item.icon} selected={item.selected} />}
          keyExtractor={(item) => item.label}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.filterList}
        />
        <IdeaSection title="Romantic Dinners" data={romanticDinners} />
        <IdeaSection title="Outdoor Adventures" data={outdoorAdventures} />
        <IdeaSection title="Unique Experiences" data={uniqueExperiences} />
        <View style={{ height: 100 }} />
      </ScrollView>
      <BottomNavBar />
    </SafeAreaView>
  );
};

const getStyles = (theme) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme === 'dark' ? COLORS.backgroundDark : COLORS.backgroundLight,
  },
  filterList: {
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
});

export default ExploreScreen;
