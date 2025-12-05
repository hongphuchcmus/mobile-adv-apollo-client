import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { useAuth } from "@/context/auth-context";
import { router } from "expo-router";
import { Button, StyleSheet, View } from "react-native";

export default function ProfileScreen() {
  const { user, loggedIn, loading, logout } = useAuth();

  const handleLogout = async () => {
    await logout();
    router.replace("/");
  };

  if (loading) {
    return (
      <ThemedView style={styles.centered}>
        <ThemedText>Loading...</ThemedText>
      </ThemedView>
    );
  }

  if (!loggedIn || !user) {
    return (
      <ThemedView style={styles.centered}>
        <ThemedText>Please login first</ThemedText>
        <Button title="Login" onPress={() => router.push("/")} />
      </ThemedView>
    );
  }

  return (
    <ThemedView style={styles.container}>
      <ThemedText type="title" style={styles.greeting}>
        Welcome, {user.name}!
      </ThemedText>

      <ThemedView style={styles.profileCard}>
        <ThemedView style={styles.profileField}>
          <ThemedText type="defaultSemiBold" style={styles.label}>
            Name
          </ThemedText>
          <ThemedText style={styles.profileValue}>{user.name}</ThemedText>
        </ThemedView>

        <ThemedView style={styles.divider} />

        <ThemedView style={styles.profileField}>
          <ThemedText type="defaultSemiBold" style={styles.label}>
            Email
          </ThemedText>
          <ThemedText style={styles.profileValue}>{user.email}</ThemedText>
        </ThemedView>
      </ThemedView>

      <View style={styles.navigationButtons}>
        <Button
          title="Go to Shop"
          onPress={() => router.push("/(store)/shop")}
        />
        <View style={styles.buttonSpacer} />
        <Button
          title="View Cart"
          onPress={() => router.push("/(store)/cart")}
        />
      </View>

      <View style={styles.buttonSpacer} />
      <Button title="Logout" onPress={handleLogout} />
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  centered: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  container: {
    flex: 1,
    paddingHorizontal: 16,
    paddingVertical: 64,
  },
  greeting: {
    marginBottom: 24,
    textAlign: "center",
  },
  profileCard: {
    padding: 16,
    marginVertical: 16,
    borderWidth: 1,
    borderColor: "#ccc",
  },
  profileField: {
    paddingVertical: 12,
  },
  label: {
    fontSize: 14,
    marginBottom: 8,
    color: "#666",
  },
  profileValue: {
    fontSize: 16,
  },
  divider: {
    height: 1,
    backgroundColor: "#ddd",
    marginVertical: 8,
  },
  navigationButtons: {
    marginVertical: 16,
  },
  buttonSpacer: {
    height: 8,
  },
});
