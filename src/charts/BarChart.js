// src/charts/BarChart.js
import React from 'react';
import { View, Dimensions } from 'react-native';
import { BarChart } from 'react-native-chart-kit';

const screenWidth = Dimensions.get('window').width - 80;

export default function CustomBarChart({ data, theme }) {
  const chartConfig = {
    backgroundColor: theme.card,
    backgroundGradientFrom: theme.card,
    backgroundGradientTo: theme.card,
    decimalPlaces: 0,
    color: (opacity = 1) => theme.primary,
    labelColor: (opacity = 1) => theme.text,
    style: {
      borderRadius: 16,
    },
    propsForBackgroundLines: {
      stroke: theme.textSecondary,
      strokeOpacity: 0.3,
    },
    barPercentage: 0.5,
  };

  return (
    <View>
      <BarChart
        data={data}
        width={screenWidth}
        height={220}
        chartConfig={chartConfig}
        verticalLabelRotation={0}
        style={{
          marginVertical: 8,
          borderRadius: 16,
        }}
        showBarTops={false}
        fromZero={true}
      />
    </View>
  );
}