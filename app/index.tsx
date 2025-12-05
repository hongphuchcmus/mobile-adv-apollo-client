import ParallaxScrollView from "@/components/parallax-scroll-view";
import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { Fonts } from "@/constants/theme";
import { useAuth } from "@/context/auth-context";
import { LoginResponse, MutationLoginArgs } from "@/generated/graphql";
import { gql, TypedDocumentNode } from "@apollo/client";
import { useMutation } from "@apollo/client/react";
import { Image } from "expo-image";
import { router } from "expo-router";
import { useState } from "react";
import { Alert, Button, StyleSheet, TextInput } from "react-native";

type LoginMutation = {
  login: LoginResponse;
};

const LOGIN: TypedDocumentNode<LoginMutation, MutationLoginArgs> = gql`
  mutation Login($email: String!, $password: String!) {
    login(email: $email, password: $password) {
      ... on LoginSuccess {
        success
        message
        token
        user {
          id
          name
          email
        }
      }
      ... on LoginError {
        success
        message
      }
    }
  }
`;

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { login: authLogin } = useAuth();
  const [login, { loading, error }] = useMutation(LOGIN);

  async function handleSubmit() {
    if (!email.trim() || !password.trim()) {
      Alert.alert("Error", "Please enter both email and password");
      return;
    }

    try {
      const result = await login({ variables: { email, password } });

      if (!result.data) return;

      const loginResult = result.data.login;

      if (loginResult.__typename === "LoginSuccess") {
        await authLogin(loginResult.user, loginResult.token);
        router.replace("/(store)/profile");
      } else {
        console.error("Failed to login: ", loginResult.message);
        Alert.alert("Login Failed", loginResult.message);
      }
    } catch (err) {
      console.error("Failed to login: ", err);
      Alert.alert("Error", "Something went wrong. Please try again.");
    }
  }

  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: "#D0D0D0", dark: "#353636" }}
      headerImage={
        <Image
          source={require("@/assets/images/graphql-svgrepo-com.png")}
          style={styles.headerImage}
        />
      }
    >
      <ThemedView style={styles.titleContainer}>
        <ThemedText type="title" style={{ fontFamily: Fonts.rounded }}>
          Login
        </ThemedText>
      </ThemedView>

      {error && (
        <ThemedView style={styles.errorContainer}>
          <ThemedText style={styles.errorText}>
            Network Error: {error.message}
          </ThemedText>
        </ThemedView>
      )}

      <ThemedView>
        <ThemedText>Email</ThemedText>
        <TextInput
          value={email}
          onChangeText={setEmail}
          autoCapitalize="none"
          keyboardType="email-address"
          style={styles.input}
          editable={!loading}
          placeholder="Enter your email"
        />

        <ThemedText>Password</ThemedText>
        <TextInput
          value={password}
          onChangeText={setPassword}
          secureTextEntry
          style={styles.input}
          editable={!loading}
          placeholder="Enter your password"
        />

        <Button
          title={loading ? "Loading..." : "Login"}
          onPress={handleSubmit}
          disabled={!email.trim() || !password.trim() || loading}
        />
      </ThemedView>
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  headerImage: {
    height: 256,
    width: 256,
    bottom: 0,
    left: 0,
    position: "absolute",
  },
  titleContainer: {
    flexDirection: "row",
    gap: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 12,
    borderRadius: 6,
    marginBottom: 16,
  },
  errorContainer: {
    backgroundColor: "#ffebee",
    padding: 12,
    borderRadius: 6,
    marginVertical: 12,
  },
  errorText: {
    color: "#c62828",
    fontSize: 14,
  },
  loadingContainer: {
    alignItems: "center",
    padding: 20,
  },
});
