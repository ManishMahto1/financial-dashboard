export async function fetchStats(range: string = '3 Days') {
  try {
    const response = await fetch(`/api/stats?range=${encodeURIComponent(range)}`);
    if (!response.ok) {
      throw new Error('Failed to fetch stats');
    }
    return await response.json();
  } catch (error) {
    console.error('Error fetching stats:', error);
    throw error;
  }
}

export async function fetchCharts() {
  try {
    const response = await fetch('/api/charts');
    if (!response.ok) {
      throw new Error('Failed to fetch charts');
    }
    return await response.json();
  } catch (error) {
    console.error('Error fetching charts:', error);
    throw error;
  }
}