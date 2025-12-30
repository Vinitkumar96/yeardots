import { useFonts } from "expo-font";
import { FlatList, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Index() {
  const year = new Date().getFullYear();
  console.log(year);
  const today = new Date();

  const isLeapYear = (year: number) => {
    return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
  };

  const totalDays = isLeapYear(year) ? 366 : 365; //damnn

  const startofYear = new Date(year, 0, 1);
  console.log(startofYear); // 2024-12-31T18:30:00.000Z
  //@ts-ignore
  const dayOfYear = Math.floor((today - startofYear) / (1000 * 60 * 60 * 24)) + 1;

  const daysLeft = totalDays - dayOfYear;
  const percentCompleted = Math.round((dayOfYear / totalDays) * 100);

  const daysArray = Array.from({ length: totalDays });

  const [fontLoaded] = useFonts({
    "Playfair-Italic": require("../assets/fonts/PlayfairDisplay-Italic.ttf"),
  });

  if (!fontLoaded) {
    return null;
  }

  return (
    <SafeAreaView style={styles.container}>
      {/* header */}
      <View style={styles.yearContainer}>
      <Text style={styles.year}>{year}</Text>
      </View>
      

      {/* body */}
      <FlatList
        data={daysArray}
        contentContainerStyle={styles.flatliststyle}
        numColumns={15}
        keyExtractor={(_, index) => index.toString()}
        renderItem={({ index }) => (
          <View
            style={[
              styles.circle,
              { backgroundColor: index < dayOfYear ? "#6C7CFF" : "#2C2C2C" },
            ]}
          />
        )}
      />

      {/* footer */}
      <View style={styles.footer}>
        <Text style={styles.leftText}>{daysLeft}d left</Text>
        <Text style={styles.percentText}>{percentCompleted}%</Text>
      </View>
    </SafeAreaView>
  );
}

//@ts-ignore
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000",
    alignItems: "center",
  },
  year: {
    fontFamily: "Playfair-Italic",
    fontSize: 36,
    color: "#fff",
    paddingBottom:12,
    textAlign:"center"
  },
  yearContainer:{
    width:"100%",
    borderBottomWidth:1,
    borderBottomColor:"#2C2C2C",
    marginBottom:50,
    marginTop:10,
  },
  grid: {
    alignItems: "center",
  },
  circle: {
    width: 12,
    height: 12,
    borderRadius: 8,
    margin: 5,
  },
  footer: {
    flexDirection: "row",
    gap: 10,
    marginBottom: 40,
  },
  leftText: {
    color: "red",
    fontSize: 16,
  },
  percentText: {
    color: "#aaa",
    fontSize: 16,
  },
  flatliststyle: {
    // backgroundColor:"#1a1a1a",
    padding: 10,
  },
});
