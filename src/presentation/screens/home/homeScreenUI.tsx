import { User } from "@data/models/user";
import { BASE_URL_API } from "@env";
import {
  GlobalDialogTypes,
  showGlobalDialog,
  showLoading,
} from "@redux/slices/globalDialog";
import { store } from "@redux/store";
import {
  Button,
  FlatList,
  Text,
  View,
  StyleSheet,
  ActivityIndicator,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

interface HomeScreenUIProps {
  isFetching?: boolean;
  userList?: User[];
}

function HomeScreenUI({
  isFetching = false,
  userList = [],
}: HomeScreenUIProps) {
  return isFetching ? (
    <ActivityIndicator size="large" style={styles.center} />
  ) : (
    <FlatList
      data={userList}
      keyExtractor={(item, index) => `${item.id}-${index}`}
      renderItem={({ item }) => (
        <View style={styles.item}>
          <Text style={styles.name}>{item.name}</Text>
          <Text>username: {item.username}</Text>
          <Text>e-mail: {item.email}</Text>
          <Text>
            address:{" "}
            {`${item.address.suite} , ${item.address.street} , ${item.address.city}`}
          </Text>
          <Text>phone: {item.phone}</Text>
          <Text>website: {item.website}</Text>
          <Text>
            company:{" "}
            {`${item.company.name} , ${item.company.catchPhrase} , ${item.company.bs}`}
          </Text>
        </View>
      )}
    />
  );
}

export default HomeScreenUI;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    position: "relative",
    padding: 15,
  },
  center: { flex: 1, justifyContent: "center", alignItems: "center" },
  item: { padding: 16, borderBottomWidth: 1, borderBottomColor: "#ccc" },
  name: { fontWeight: "bold", fontSize: 16 },
});
