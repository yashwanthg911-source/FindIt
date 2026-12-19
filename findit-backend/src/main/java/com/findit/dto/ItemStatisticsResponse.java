
package com.findit.dto;

public class ItemStatisticsResponse {

    private long lostItems;
    private long foundItems;
    private long resolvedItems;
    private long activeReports;

    public ItemStatisticsResponse(
            long lostItems,
            long foundItems,
            long resolvedItems,
            long activeReports) {

        this.lostItems = lostItems;
        this.foundItems = foundItems;
        this.resolvedItems = resolvedItems;
        this.activeReports = activeReports;
    }

    public long getLostItems() {
        return lostItems;
    }

    public long getFoundItems() {
        return foundItems;
    }

    public long getResolvedItems() {
        return resolvedItems;
    }

    public long getActiveReports() {
        return activeReports;
    }
}
