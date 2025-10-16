import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Image } from 'react-native';

export default function App() {
  // Infos dynamiques
  const student = {
    school: "ECOLE MAROCAINE DES SCIENCES DE L'INGENIEUR",
    year: "2025 - 2026",
    niveau: "4ème Année",
    filiere: "AP",
    nom: "BAKOUR",
    prenom: "MEHDI",
    cin: "BK736188",
    code: "C-2025",
    adresse: "217, BD BIR ANZARANE - CASABLANCA",
    photo: "https://randomuser.me/api/portraits/men/75.jpg", 
  };

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        {/* Bande supérieure verte */}
        <View style={styles.header}>
          <Image
            source={{ uri: 'https://media.licdn.com/dms/image/v2/C4D05AQEFDai4Cvg59g/videocover-high/videocover-high/0/1627503697057?e=2147483647&v=beta&t=Xxr6MWE2055L47iw9iVF7T3uFNRmAiZN5RexbrkAIoU' }}
            style={styles.logo}
          />
          <View style={{ flex: 1 }}>
            <Text style={styles.school}>{student.school}</Text>
            <Text style={styles.subtext}>Membre de HONORIS UNITED UNIVERSITIES</Text>
            <Text style={styles.year}>CARTE D'ÉTUDIANT {student.year}</Text>
          </View>
        </View>

        {/* Section principale */}
        <View style={styles.body}>
          <View style={styles.info}>
            <Text style={styles.line}>
              <Text style={styles.label}>Niveau : </Text>
              <Text style={styles.value}>{student.niveau}</Text>
            </Text>

            <Text style={styles.line}>
              <Text style={styles.label}>Filière : </Text>
              <Text style={styles.value}>{student.filiere}</Text>
            </Text>

            <Text style={styles.line}>
              <Text style={styles.label}>Nom : </Text>
              <Text style={styles.value}>{student.nom}</Text>
            </Text>

            <Text style={styles.line}>
              <Text style={styles.label}>Prénom : </Text>
              <Text style={styles.value}>{student.prenom}</Text>
            </Text>

            <Text style={styles.line}>
              <Text style={styles.label}>CIN : </Text>
              <Text style={styles.value}>{student.cin}</Text>
            </Text>
          </View>

          <Image source={{ uri: student.photo }} style={styles.photo} />
        </View>

        {/* Code étudiant et bande verte inférieure */}
        <View style={styles.footer}>
          <Text style={styles.code}>*{student.code}*</Text>
          <Text style={styles.address}>{student.adresse}</Text>
        </View>
      </View>

      <StatusBar style="auto" />
    </View>
  );
}

// 🎨 Styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#e5e5e5',
    alignItems: 'center',
    justifyContent: 'center',
  },
  card: {
    width: 330,
    borderRadius: 10,
    backgroundColor: '#fff',
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#ccc',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    paddingHorizontal: 10,
    paddingVertical: 10,
    borderBottomColor: '#ddd',
    borderBottomWidth: 1,
  },
  logo: {
    width: 45,
    height: 45,
    resizeMode: 'contain',
    marginRight: 10,
  },
  school: {
    fontSize: 13,
    fontWeight: 'bold',
    color: '#006633',
  },
  subtext: {
    fontSize: 10,
    color: '#555',
  },
  year: {
    fontSize: 11,
    color: '#000',
    marginTop: 3,
    fontWeight: 'bold',
  },
  body: {
    flexDirection: 'row',
    padding: 10,
    justifyContent: 'space-between',
  },
  info: {
    flex: 1,
  },
  label: {
    fontWeight: 'bold',
    color: '#333',
  },
  value: {
    color: '#003366',
  },
  line: {
    fontSize: 13,
    marginBottom: 4,
  },
  photo: {
    width: 80,
    height: 100,
    borderRadius: 5,
    marginLeft: 10,
  },
  footer: {
    backgroundColor: '#006633',
    paddingVertical: 6,
    alignItems: 'center',
  },
  code: {
    color: '#fff',
    fontWeight: 'bold',
    marginBottom: 2,
  },
  address: {
    color: '#fff',
    fontSize: 10,
  },
});
