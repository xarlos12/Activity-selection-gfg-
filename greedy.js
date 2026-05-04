class Solution {
    public int activitySelection(int[] start, int[] finish) {
        // code here
        int activities[][] = new int[start.length][3];
        for(int i = 0; i < start.length; i++) {
            activities[i][0] = i;
            activities[i][1] = start[i];
            activities[i][2] = finish[i];
        }
        Arrays.sort(activities, (a,b)->a[2]-b[2]);
        int maxAct = 0;
        
        // List<Integer> ans = new ArrayList<>();
        maxAct = 1;
        // ans.add(activities[0][0]);
        int lastfinish = activities[0][2];
        for(int i = 1; i < start.length; i++) {
            if(activities[i][1] > lastfinish) {
                maxAct++;
                // ans.add(activities[i][0]);
                lastfinish = activities[i][2];
            }
        }
        return maxAct;
    }
}
