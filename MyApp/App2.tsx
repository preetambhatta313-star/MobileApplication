import { useState } from "react";
import { TouchableOpacity, Alert, View, Text, StyleSheet, ScrollView, FlatList } from "react-native";

const App = () => {
  const [isPlaying, setIsPlaying] = useState(false);

  const songs = [
    { id: "1", title: "Blinding Lights", artist: "The Weeknd" },
    { id: "2", title: "Shape of You", artist: "Ed Sheeran" },
    { id: "3", title: "Dance Monkey", artist: "Tones and I" },
    { id: "4", title: "Stay", artist: "The Kid LAROI" },
  ];

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerText}>Music Player</Text>
      </View>

      {/* Now Playing Card */}
      <View style={styles.card}>
        <Text style={styles.songTitle}>Blinding Lights</Text>
        <Text style={styles.artist}>The Weeknd</Text>

        {/* Player Controls */}
        <View style={styles.controls}>
          <TouchableOpacity 
            style={styles.button}
            onPress={() => Alert.alert("Previous")}
          >
            <Text style={styles.buttonText}>⏮</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.playButton}
            onPress={() => setIsPlaying(!isPlaying)}
          >
            <Text style={styles.playText}>{isPlaying ? "⏸" : "▶️"}</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.button}
            onPress={() => Alert.alert("Next")}
          >
            <Text style={styles.buttonText}>⏭</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Song List */}
      <View style={styles.listContainer}>
        <Text style={styles.listTitle}>Songs</Text>
        <FlatList
          data={songs}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <TouchableOpacity 
              style={styles.songItem}
              onPress={() => Alert.alert("Now Playing", item.title)}
            >
              <Text style={styles.itemTitle}>{item.title}</Text>
              <Text style={styles.itemArtist}>{item.artist}</Text>
            </TouchableOpacity>
          )}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
    paddingTop: 55,
  },
  header: {
    backgroundColor: "blue",
    padding: 20,
  },
  headerText: {
    fontSize: 24,
    color: "white",
    fontWeight: "bold",
  },
  card: {
    backgroundColor: "white",
    margin: 20,
    padding: 20,
    borderRadius: 10,
    alignItems: "center",
  },
  songTitle: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 10,
  },
  artist: {
    fontSize: 16,
    color: "gray",
    marginBottom: 20,
  },
  controls: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    width: "100%",
  },
  button: {
    padding: 10,
  },
  buttonText: {
    fontSize: 24,
  },
  playButton: {
    backgroundColor: "blue",
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: "center",
    alignItems: "center",
  },
  playText: {
    fontSize: 24,
    color: "white",
  },
  listContainer: {
    padding: 20,
  },
  listTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 10,
  },
  songItem: {
    padding: 10,
    backgroundColor: "lightgray",
    marginBottom: 5,
    borderRadius: 5,
  },
  itemTitle: {
    fontSize: 16,
    fontWeight: "bold",
  },
  itemArtist: {
    fontSize: 14,
    color: "gray",
  },
});

export default App;