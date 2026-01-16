# GRAPH DISPLAY TABLE EDITOR

The layout editor is used to add, remove. and configure individual graphs. To open this window:

1. Right click on the graph display.
2.	Select **Graphs Layout**.

![](new graph display layout.png)

>**NOTE**: Changes take effect immediately (without saving your changes to file).

## Toolbar

| Icon | Description |
| ----------- | ----------- |
| ![](folder_open_icon.png) | Open Individual Graphs or All Graphs|
| ![](save_icon.png) | To save the graph selected in the left column, click this icon and then choose **Selected Graph**.<br><br>To save all graphs in the current layout, click this icon and the choose **All Graphs**. |
| ![](default_graph_icon.png) | Load one of the pre-defined graph layouts. |
| ![](add_graph_icon.png) | Add a new graph. To complete graph setup, you must configure the graph's [parameters](Graph Parameters.md).|
| ![](remove_graph_icon.png) | Delete the graph selected in the column on the left. |
| ![](duplicate_graph_icon.png) | Duplicate the graph selected in the column on the left. |
| ![](up_arrow.png) | Move the graph selected in the left column upwards in the list. |
| ![](down_arrow.png) | Move the graph selected in the left column downwards in the list. |
| ![](reload_icon.png) | Undo all changes to this graph layout. |

## Adding a Table

1. Click ![](add_graph_icon.png) and select **Add Table**.
2. Click the **Parameter** link. The Parameter Selector window appears. See [Selecting a Parameter](Selecting a Parameter.md) for more information on this window.
3. Double-click on the parameter whose values will be mapped in the cells of the new table. A blank table should now appear on the Graph panel.

    >**NOTE**: Your channels list must include a channel that provides the selected parameter. If you don't have a channel to do this, VCM Scanner won't query the vehicle or the external input for this data and may not know how to transform the raw data received into meaningful values.

4. Complete graph setup by configuring the graph's remaining [parameters](Graph Parameters.md).

## Adding a Histogram

1. Click ![](add_graph_icon.png) and select **Add Histogram**.
2. Click the **Parameter** link. The Parameter Selector window appears. See [Selecting a Parameter](Selecting a Parameter.md) for more information on this window.
3. Double-click on the parameter whose distribution will be plotted by this histogram.

    >**NOTE**: Your channels list must include a channel that provides the selected parameter. If you don't have a channel to do this, VCM Scanner won't query the vehicle or the external input for this data and may not know how to transform the raw data received into meaningful values.

4. Select the **Unit** for the parameter.
5. In the **Values** box, enter the values for the column labels displayed on the bottom of the histogram, separated. For example, entering "400 800 1200" would create histogram with three bars centered on 400, 800, and 1200.
6. Enter a name for this histogram in the **Label** field.
7. If you want to filter the data included in the histogram, define the filter in the **Function** box. See [Expression Filtering](Expression Filtering.md) for more information in defining filter functions.

## Editng an Existing Graph

To modify a graph that is already included in this layout:

1. Select the name of the graph in the column on the left.
2. Modify the [graph parameters](Graph Parameters.md) displayed on the right.