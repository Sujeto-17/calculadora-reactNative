import { View, Text, TextProps } from "react-native";
import React from "react";
import { GlobalStyle } from "@/styles/global-styles";

interface Props extends TextProps {
  variant?: "h1" | "h2";
}

const ThemeText = ({ children, variant = 'h1', ...rest }: Props) => {
  return (
    <Text
      style={[
        { color: "white" },
        variant == "h1" && GlobalStyle.mainResult,
        variant == "h2" && GlobalStyle.subResult,
      ]}
      numberOfLines={1} adjustsFontSizeToFit
      {...rest}
    >
      {children}
    </Text>
  );
};

export default ThemeText;
