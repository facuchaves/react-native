import React from 'react';
import { Text, View } from 'react-native';
import { useTheme } from '../theme';

type Props = {
  messages: string[];
};

const ErrorMessages = ({ messages }: Props) => {
  const { colors } = useTheme();

  if (messages.length === 0) {
    return null;
  }

  return (
    <View testID="error_messages_id">
      {messages.map((message, index) => (
        <Text
          key={`${message}-${index}`}
          testID={`error_message_id_${index}`}
          style={{ color: colors.danger, marginBottom: 4 }}>
          {message}
        </Text>
      ))}
    </View>
  );
};

export default ErrorMessages;
