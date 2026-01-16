# CHART DISPLAY LAYOUT EDITOR

The Chart Display Layout Editor is used to add, remove, and configure individual signals in the Chart vs. Time panel. To open this window:

1. Right-click on the Chart vs. Time panel.

2. Select **Charts Layout**.

    >**NOTE**: Changes take effect immediately (without saving your changes to file).

    ![](chart_display_layout_editor.png)

## Adding a Group

1. Click ![](add_chart_group_icon.png) and select **Add Table**.

2. Add the desired signals to the group using the instructions below.

## Adding a Signal (Series) To a Group

1. In the column on the left, select the group that you want to add a signal to.

2. Click ![](add_chart_signal_icon.png).

3. Click the **Parameter** link. The Parameter Selector window appears.

4. Double-click on the parameter whose output you want to display.

    >**NOTE**: Your channels list must include a channel that provides the selected parameter. If you don't have a channel to do this, VCM Scanner won't query the vehicle or the external input for this data and may not know how to transform the raw data received into meaningful values. See [Selecting a Parameter](Selecting a Parameter.md) for more information.

5. Complete signal setup by configuring the signal's [parameters](Graph Parameters.md).

## Editing an Existing Signal (Series)

To configure a signal that is already included in this layout:

1. Select the name of the signal in the column on the left.

2. Modify the signal [parameters](Graph Parameters.md) displayed on the right.

## Toolbar

| Icon | Description |
| ----------- | ----------- |
| ![](folder_open_icon.png) | Load all groups, a single group, or a single series.|
| ![](save_icon.png) | To save a group whose name is selected in the left column, click this icon and then choose **Selected Group**.<br.<br>To save all groups in the current layout, click this icon and the choose All Groups.|
| ![](default_chart_icon.png) | Load one of the pre-defined chart vs. time layouts. |
| ![](add_chart_group_icon.png) | Add a new (empty) chart group. To complete group setup, add the signals (series) that would be included in the group. |
| ![](remove_chart_group_icon.png) | Delete the chart group selected in the left column.|
| ![](add_chart_signal_icon.png) | Add a new signal (series) to the group selected in the column on the left. To complete signal setup, you must configure the signal's [parameters](Graph Parameters.md). |
|![](remove_chart_signal_icon.png)| Delete the signal (series) selected in the left column |
| ![](duplicate_chart_signal_icon.png) | Duplicate the signal (series) selected in the column on the left. |
| ![](up_arrow.png) | Move the signal selected in the left column upwards in the list. |
| ![](down_arrow.png) | Move the signal selected in the left column downwards in the list. |
| ![](reload_icon.png) | Undo all changes to this chart vs. time layout. |