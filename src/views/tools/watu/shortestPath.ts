// 最短路径
export function getShortestPath(points) {
  const startCityIndex = 0;

  const result = greedyTSP(points, startCityIndex);
  // 输出结果
  if (result) {
    return result.path;
  } else {
    return [];
  }
}

function calculateDistance(city1, city2) {
  // 假设每个城市都是一个包含x和y坐标的对象
  // 这里使用欧几里得距离公式计算两点之间的距离
  const dx = city2.x - city1.x;
  const dy = city2.y - city1.y;
  return Math.sqrt(dx * dx + dy * dy);
}

function greedyTSP(cities, startCityIndex) {
  // 复制城市数组，避免修改原始数据
  let remainingCities = [...cities];
  // 移除起始城市，因为我们总是从它开始
  remainingCities.splice(startCityIndex, 1);

  // 初始化路径和当前位置
  let path = [cities[startCityIndex]];
  let currentCity = cities[startCityIndex];

  // 遍历直到所有城市都被访问
  while (remainingCities.length > 0) {
    // 找到距离当前城市最近的未访问城市
    let nextCityIndex = -1;
    let minDistance = Infinity;
    for (let i = 0; i < remainingCities.length; i++) {
      const distance = calculateDistance(currentCity, remainingCities[i]);
      if (distance < minDistance) {
        minDistance = distance;
        nextCityIndex = i;
      }
    }

    // 将找到的下一个城市添加到路径中，并从剩余城市中移除
    path.push(remainingCities[nextCityIndex]);
    remainingCities.splice(nextCityIndex, 1);

    // 更新当前城市
    currentCity = path[path.length - 1];
  }

  // 闭合路径（可选），如果问题要求回到起点
  if (path[0] !== cities[startCityIndex]) {
    path.push(cities[startCityIndex]);
  }

  // 计算并返回总路径长度（可选）
  let totalDistance = 0;
  for (let i = 1; i < path.length; i++) {
    totalDistance += calculateDistance(path[i - 1], path[i]);
  }
  // 如果闭合路径，则加上从最后一个城市回到起点的距离
  if (path[0] !== path[path.length - 1]) {
    totalDistance += calculateDistance(path[path.length - 1], path[0]);
  }
  return { path, totalDistance };
}
