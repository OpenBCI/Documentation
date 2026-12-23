---
id: GUIWidgets
title: GUI Widget Guide
---

## What is a GUI Widget?

GUI widgets are the mini tools that fit into the OpenBCI GUI’s interface panes. Examples of GUI widgets include the Time Series, FFT widget, Networking widget, and more. In the upper left-hand corner of every widget, there is a dropdown menu that lists all available widgets. If you click the dropdown and select a new widget, it will replace the current widget in that window. You can rearrange the layout of the widgets by clicking the “Layout” button in the upper right-hand side of the GUI.

The OpenBCI GUI software is compatible with macOS, Windows 10, and Linux. Download the standalone GUI directly from the [OpenBCI GitHub](https://github.com/OpenBCI/OpenBCI_GUI/releases/latest).

## Time Series

![image](../../assets/SoftwareImages/OpenBCISoftware/Cyton_TimeSeries_EyeBlink.jpg)

The Time Series is the main widget for displaying biosensing data. It processes and displays electrophysiological signals in real time, with each graph representing the voltage detected at one point in time by an electrode.

It measures the absolute amplitude of the signal in voltage, in units of μVrms (microvolts, root mean squared). In the above photo, you can clearly see three eye blinks on channels one and two.

Each Ultracortex comes with wires that are color-coded to match the GUI, which can be a useful way to keep track of which electrode maps to which channel.

### Hardware Settings

![image](../../assets/SoftwareImages/OpenBCISoftware/GUIv5.0.9_TimeSeries_HWSC_Screenshot_UnappliedSetting.png)

For Cyton users, clicking the Hardware Settings button opens a menu that allows you to fine-tune the PGA Gain, Bias, Input Type, SRB1 and SRB2 for each channel. After updating these settings, the channel will be highlighted in blue to show that there are unapplied settings. As an example, you can see Channel 1 has been highlighted in the above screenshot. Next, click `Send` to send the updated settings to the board. Then, click the `Time Series` button again to view the data.

:::tip
To change the gain of a channel, you can click a dropdown and then scroll to view more options.
:::

Starting with GUI v5.0.2, all ADS1299 boards (Cyton, Cyton+Daisy) will use a dynamic scaler. This ensures that the scale factor, set in the Hardware Settings view, is always in sync with the numbers shown on user interface displays and recordings. Also, users will need to stop the data stream in order to access the Hardware Settings UI inside the Time Series Widget. An explanation of the various Hardware Settings available for use with the Cyton and Cyton+Daisy are listed below:

#### PGA Gain

The PGA Gain has seven options: x1, x2, x4, x6, x8, x12, and x24.
The PGA Gain refers to the amplification factor that can be adjusted programmatically to amplify the input signal before it is converted from analog to digital.
In the context of the ADS1299 board or any similar analog front-end with programmable gain amplifiers (PGAs), increasing the gain amplifies the input signal before it is digitized by the Analog-to-Digital Converter (ADC). Here’s what happens when you increase the gain:

1. **Signal Amplification**: The primary purpose of increasing the gain is to amplify weak signals to a measurable level. Biopotential signals, such as EEG (electroencephalography) or ECG (electrocardiography), are often very small in amplitude. Increasing the gain allows these weak signals to be more easily detected and measured.

2. **Improved Signal-to-Noise Ratio (SNR)**: By amplifying the signal, the desired signal (such as EEG or ECG) becomes more prominent relative to any background noise present in the signal. This improves the SNR, which is crucial for accurate signal analysis and interpretation.

3. **Dynamic Range Utilization**: Analog-to-digital converters (ADCs) have a finite range within which they can accurately measure signals. Increasing the gain ensures that the input signal amplitude falls within this range optimally. This prevents the signal from being too weak (underutilizing the ADC’s resolution) or too strong (risking saturation or clipping).

4. **Adjustment for Different Signal Levels**: Different applications or measurement scenarios may require different gain settings to ensure that the signal amplitude is appropriate for accurate digitization and subsequent analysis.

#### Input Type

Each channel in the ADS1299 chip has a multiplexer that allows for the testing, calibration or measurement of biosignals for each channel. Below is a table with all the different input types and what they can be used for. By default, the Input Type "Normal" must be selected to record biosignals using the Cyton and Cyton+Daisy.

| Mode          | Description                                  | When to Use                                      |
| ------------- | -------------------------------------------- | ------------------------------------------------ |
| **Normal**    | Measures biopotentials (EEG, ECG, EMG, EOG)  | Default for all channels                         |
| **Shorted**   | INxP is shorted to INxN                      | Measure ADC noise floor and PGA gain noise       |
| **MVDD**      | INxP = INxN = AVDD/2                         | Measure ADC offset                               |
| **Test**      | Injects square wave into the ADS1299 channel | Calibration & debugging                          |
| **BIAS Meas** | Measures BIAS output                         | Checking BIAS drive                              |
| **Temp**      | Measures internal temperature sensor output  | Measure internal temperature of the ADS1299 chip |
| **BIAS_DRP**  | Measures BIAS output                         | Set positive electrode as the BIAS driver        |
| **BIAS_DRN**  | Measures BIAS output                         | Set negative electrode as the BIAS driver        |

:::note

Temp, BIAS_DRP and BIAS_DRN are advanced features that are not normally used during the Normal operation of the Cyton and Cyton+Daisy. An explanation for these channel modes can be found in [Page 50 of the ADS1299 datasheet](https://www.ti.com/lit/ds/symlink/ads1299.pdf?ts=1740583903941&ref_url=https%253A%252F%252Fwww.ti.com%252Fproduct%252FADS1299).

:::

#### Bias Include

The Bias Include option is a Yes or No setting that determines whether the bias is included.

When the bias is included, the system applies a common-mode bias voltage to the input signals. This helps to stabilize the signals and improve the signal-to-noise ratio (SNR) by reducing common-mode interference and ensuring the signals are within the optimal range for accurate measurement.

When the bias is not included, the input signals are measured without the application of the common-mode bias voltage. This mode might be used for specific types of measurements or diagnostics where the biasing is not necessary or could interfere with the signals being measured.

#### SRB1 (Single Reference Buffer 1)

SRB1 or Single Reference Buffer 1 allows all the Negative inputs (INxN) to be set as the reference for the Positive Input (INxP) of a channel. This allows for all negative inputs to be connected to the same electrode, commonly an earclip electrode. SRB1 can be used for an EEG setup but it is a binary input. But, please note that SRB1 is a binary register bit in that either all negative inputs are connected to SRB1 when enabled or they are all disconnected from SRB1 when disabled. This is the reason that we recommend to use the Negative Input as electrode input and SRB2 as the reference in case differential and referential setup are to be used together. More information on this can be found in [Page 59 of the ADS1299 datasheet](https://www.ti.com/lit/ds/symlink/ads1299.pdf?ts=1740583903941&ref_url=https%253A%252F%252Fwww.ti.com%252Fproduct%252FADS1299).

#### SRB2 (Single Reference Buffer 2)

SRB2 or Single Reference Buffer 2 allows any Positive Input (INxP) to be set as the reference for the Negative Input (INxN) of a channel. If SRB2 is set to "On", then the Negative Input of that channel will reference the SRB2 electrode, commonly an earclip electrode. If SRB2 is set to "Off", then the Negative Input will reference the Positive Input of that channel. The flexibility of SRB2 allows for differential and referential setups to be used with the same ADS1299 chip. That means, some channels can be used in a differential setup like EMG, ECG or EOG and the other channels can be used to measure referential signals like EEG. More information on this can be found in the Channel Specific Settings starting at [Page 50 of the ADS1299 datasheet](https://www.ti.com/lit/ds/symlink/ads1299.pdf?ts=1740583903941&ref_url=https%253A%252F%252Fwww.ti.com%252Fproduct%252FADS1299).

### Filters

![image](../../assets/SoftwareImages/OpenBCISoftware/GUI_5.1.0-FiltersUI.png)

The GUI contains several built-in filters that can be applied to the data in real-time. These can be accessed by clicking on the `Filters` button. This will open a menu that allows you to toggle the filters on/off, choose the frequency range, type, and order of the filters. On the top right you will find the notch filter, which can be used to [reduce AC noise](../../Troubleshooting/01-MinimizingNoise.md#filter-out-ac-noise) by filtering out 50Hz or 60Hz noise. To the left of the notch filter, there is a dropdown menu to choose between applying a bandpass or bandstop filter to your data. The bandpass filter allows a specific range of frequencies to pass through while attenuating frequencies outside of that range. On the other hand, the bandstop attenuates a specific range of frequencies while allowing frequencies outside of that range to pass through.

The filter parameters specify the start and stop frequencies, the filter type (Butterworth, Chebyshev, Bessel), and order of the filter. You can also toggle the filter on/off by clicking on the circle under the 'Channel' header (you will see the circle turn black if turned off). If you want to apply different filter settings to a specific channel, you can click on the 'Show Channels' dropdown to edit the parameters for each individual channel. The picture above shows the expanded filter menu.

Click the save button to save your current filter settings. If you want to load a previous filter configuration, click the load button and choose the settings file you want to load. The reset button will return all filter settings to their default values.

### Other Settings

**Channel Buttons**: These buttons represent each connected electrode channel. You can toggle them on/off to control whether or not you want to collect data from that electrode.

**View Settings**:

_Vertical Scale_ — Controls the range of μV displayed in the time series.
Note: Set to auto to avoid chopping off data and showing good peaks and troughs. Fine-tune as necessary.

_Window_ — Controls the amount of time that is shown in the series.

**Railed/Near Railed Warnings**:
These warnings show that there is no or poor signal and that you need to check the electrodes to ensure that they are making good contact with your body.

:::info
As of GUI 5.0.9, use the new [Cyton Signal Widget](../OpenBCISoftware/02_GUI_Widget_Guide.md#cyton-signal-widget) to check the impedance on individual channels. While in Live mode, you can check the "Railed Percentage" to check the status of all electrodes at once.
:::

## FFT Plot

<img src="https://raw.githubusercontent.com/openbci-archive/Docs/refs/heads/master/assets/images/GUI_FTT.jpg" width="100%" />

This is a standard data visualization feature of biosensing tools. The x-axis displays various frequencies, and the y-axis shows each frequency’s respective amplitudes in μV. These amplitudes are displayed logarithmically by default — a recommended setting — but you can alter this in the "Log/Lin" dropdown.

:::note
Each color in the FFT Plot is color-coded to match the channels in the time series.
:::

:::tip
In the picture below, you can see great Alpha Waves centered around 10 Hz using the [OpenBCI Ganglion](https://shop.openbci.com/products/ganglion-board) and [Headband Kit](https://shop.openbci.com/products/openbci-eeg-headband-kit).
:::

![Ganglion FFT Alpha Waves](../../assets/SoftwareImages/OpenBCISoftware/GUI_5.1.1_Ganglion_PostSignalCheck_AlphaWaves.png)

## Accelerometer

<img src="https://raw.githubusercontent.com/openbci-archive/Docs/refs/heads/master/assets/images/GUI_Accel.jpg" width="100%" />

Each OpenBCI board is fitted with a three-axis accelerometer, the data from which is streamed to this widget. This accelerometer measures the acceleration of the board itself on an XYZ-axis.

**Axis Graph**: Displays relative XYZ-acceleration at the current moment visually on a graph

**Timeline**: Displays relative XYZ accelerations over time, color-coded by axis.

## Channel Select UI (Multiple Widgets)

Some widgets in the OpenBCI GUI have a feature which allows you to select the channels that will control the behavior of that widget. Clicking on the `Channels` button will expand the UI and show buttons which correlate to each available channel. This feature gives users more control over visualizing data. Let's go over the UI and what it means.

### Border

- Green Border: Data is streaming for that channel
- Red Border: Data is not streaming for that channel

### Fill

- Blue Fill: Data will be used by this widget for that channel
- Grey Fill: Data will not be used by this widget for that channel

### Example Configuration

In the screenshot below, we see the Channel Select UI open in both the Time Series and FFT widgets. In both widgets, we see buttons correlating to each channel. We have disabled streaming for channels 2 through 6 using the round buttons in the Time Series widget on the left side of each channel. As such, these channels have a red border in the Channel Select UI. In contrast, channels 1, 7, and 8 are still streaming data and they have a green border. However, we have turned off the Channel Select button for channel 7 in the Time Series widget, which causes it to not be shown only in this widget.

Next, let's look closely at the FFT Plot widget in the top right. Though we have hidden channel 7 from the Time Series widget, the data is still streaming and we see a blue fill on button for Channel 7. In this case, we still want to see data in the FFT Plot from all channels, and we can do just that! We see the peeks in the graph correlating to channels 1, 7, and 8. We do not see data from Channels 2 through 6 only because the data is all zeros.

![Channel Select Feature Screenshot](../../assets/SoftwareImages/OpenBCISoftware/GUI_5.1.0-ChannelSelectFeature_SyntheticData.png)

While this example is not a realistic setup, it shows the level of control and customization that is possible across all widgets that have the Channel Select UI. Find your perfect layout and then remember to [save your Settings using the `Settings` tab in the top right of the GUI!](../../Software/OpenBCISoftware/01-OpenBCI_GUI.md#decrease-setup-time-by-savingloading-settings) Have fun!

## Head Plot

The head plot displays which regions of the head are experiencing the most activity. The deeper the red in a region, the more brain activity there is occurring in that region. Contour lines are also shown to connect various regions of similar activity levels.

Each number on the diagram corresponds to an electrode channel displayed in the time series widget. These numbers correspond with the suggested assembly for the Ultracortex Mark IV. However, each can be dragged to different locations for custom configurations.

### Default Node Placement

Based off of 10-20 model

| #   | 10-20 Node |
| --- | ---------- |
| 1   | Fp1        |
| 2   | Fp2        |
| 3   | C3         |
| 4   | C4         |
| 5   | P7/T5\*    |
| 6   | P8/T6\*    |
| 7   | O1         |
| 8   | O2         |

\* P7 and P8 are the new terminologies for nodes T5 and T6

### Polarity

When compared to a reference, the pin inputs can produce a positive or negative value. Choosing "+/-" will display the true value as measured from the reference. So if the voltage is measured as lower than the reference, your value will appear negative (or blue), and if the voltage is measured to be higher the value will be positive.

<img src="https://raw.githubusercontent.com/openbci-archive/Docs/refs/heads/master/assets/images/GUI_Headplot_both.jpg" width="50%" />

Alternatively, "+" will display only an absolute value, without regard to whether the signal was positive or negative.

<img src="https://raw.githubusercontent.com/openbci-archive/Docs/refs/heads/master/assets/images/GUI_Headplot_pos.jpg" width="50%" />

## Spectrogram Widget

![GUI v5 Screenshot with Spectrogram Labeled](../../assets/SoftwareImages/OpenBCISoftware/GUIv5_SpectrogramScreenshot_Labeled.png)

This widget contains a dual spectrogram display which allows users to see changes in FFT data over time. In the above screenshot, you can see GUI synthetic data being plotted in the Spectrogram widget, and this can be confirmed by counting the "peaks" in the TimeSeries data for each channel. Also, you can see the FFT widget is open and has been labeled. This allows us to see and confirm the data that is in the dual spectrogram display.

The channel selector in this widget has two rows. The top row selects channels to include in the top spectrogram, and the bottom row selects channels for the lower spectrogram. By default, this widget will be setup to compare Left hemisphere vs Right hemisphere.

The "Max Freq." dropdown controls the maximum frequency to display. The "Samples" dropdown controls how fast data is fed to the graph (1Hz == Once per second). The "Log/Lin" dropdown toggles the color gradient to use on both spectrograms. On the right of the Spectrogram widget, you will see a thick line to display the current color gradient.

_Important: The data/graphs displayed in this widget are an approximation, and should not be used in any serious contexts or diagnosis._

## Focus Widget

The widget uses the BrainFlow Metric feature to detect Relaxation or Concentration, aka Focus. We also have the ability to change the classification method used! In the screenshot below, you will see synthetic Alpha waves from Channel 2 being used to control the Relaxation metric. **Make sure to try the built-in [Auditory Feedback](#auditory-feedback) feature!**

![GUI 5.0.6 Focus Widget with Synthetic Data](../../assets/SoftwareImages/OpenBCISoftware/GUI_5.0.6-FocusWidgetSyntheticData.png)

**Channel Select**: Using the "Channels" button at the top left of the widget, we can select which channels/electrodes to feed into the BrainFlow metric. The accuracy of the metric will depend on the channels used. With OpenBCI hardware and the GUI, users have the freedom to change physical electrode positions and select the best combination for the desired metric!

**Metric**: Choose from "Relaxation" or "Concentration" as the desired flavor of Focus to detect. "Relaxation" generally looks at FFT values associated with Delta, Theta and Alpha brainwaves, while "Concentration" looks at Beta and Gamma brainwaves. Relaxation is usually achieved by "meditating" with eyes closed, while Concentration can be achieved by focusing intently with eyes open. Models were trained using band powers. There is no training phase, and predefined coefficients are used.

**Classifier**: Using BrainFlow Metrics allows us to choose our classifier for both metrics. This can be Regression, KNN, SVM, or LDA. You are free to change this setting at any time to experiment! We recommend Regression by default.

**Threshold**: Use this dropdown to select the threshold for the metric to determine if you are "Relaxing" or "Concentrating". You can see the metric value displayed in the top row of the table in this widget, it ranges from 0 to 1.

**Window**: This allows you to select the window of time used to calculate the metric value by looking at the average band powers over the selected time period.

### **Auditory Feedback**

Starting with GUI 5.0.6, the Focus Widget is able to provide auditory feedback. This means you can use your brain control the volume of a peaceful musical chord. Simply press the "Turn Audio On" button to activate this feature. We recommend the default settings as a fun way to practice mindfulness and relaxation using OpenBCI hardware and one or two electrodes attached to the forehead (usually Fp1 and Fp2).

![GUI 5.0.6 Focus Widget with Synthetic Data](../../assets/SoftwareImages/OpenBCISoftware/GUI_5.0.6-FocusWidgetAuditoryFeedbackHighlighted.png)

**In-depth Info on Auditory Feedback Feature**: There are two modes which are controlled via the second button under the large circle: metric value and band powers.

- Using the metric value, the volume of all of the musical notes will increase or decrease based on the metric value (0 to 1) displayed in the table.
- Using the band powers, certain musical notes will get louder or quieter and are directly correlated to the band power values displayed in the table (0 to 1). Lower notes are associated with lower frequencies, and higher notes are associated with higher frequencies. So, if you have predominate alpha brainwaves, you will likely hear lower and middle tones from the chord.

## Band Power

The band power widget shows the relative voltages of the various brain wave categories. Each type of brain wave represents a subset of frequencies, which represent different states of activity. The widget is a great "at-a-glance" look into your brain’s activity.

### Types of Waves

| Wave  | Frequency (Hz) | Description                                                                                                                                                                              |
| :---: | :------------: | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Gamma |     32-100     | Signifies heightened perception, learning and problem solving tasks, as well as alertness. It occurs when there is simultaneous information processing from multiple parts of the brain. |
| Beta  |     13-32      | Signifies normal alert consciousness and active thinking. It occurs when one is focusing on work, solving a problem, learning a new concept, or engaging in active conversation.         |
| Alpha |      8-13      | Signifies physical and mental relaxation. They occur when your eyes are closed, when one is being artistic, and during yoga.                                                             |
| Theta |      4-8       | Signifies deep relaxation, creativity, insight, reduced consciousness. They are picked up during day dreaming and deep meditation.                                                       |
| Delta |     0.5-4      | Signifies sleep, dreaming. Occurs when we enjoy restorative, deep, dreamless sleep.                                                                                                      |

Example data in the Band Power Widget:

![Band Power Widget.](../../assets/SoftwareImages/OpenBCISoftware/bandpower_widget.png)

:::note
Changing the settings for `Smooth` or `Filters?` in one of `FFT Plot` or `Band Power` will affect these settings for both widgets.
:::
![Smooth and Filters?.](../../assets/SoftwareImages/OpenBCISoftware/Smooth_Filters_FFT_Bandpower.png)

## EMG

In a nutshell, we are trying to map the current flex of a muscle into the “comfortable flex range” of said muscle, and then represent that as a decimal between 0 and 1. In theory, if you relax, the value will be 0, and if you flex, the value will go to 1.

The current EMG strength is a collection of raw voltage values averaged (or smoothed) over a known window of time. The bigger the window you are averaging over, the smoother the data. We establish an upper threshold (the outer dark blue circle of the circular visualizer) and a lower threshold (the inner dark blue circle) for the constantly updating “comfortable EMG range.” Then we’re mapping the current EMG (the filled circle that matches the color of the channel) value between the upper and lower thresholds.

This pseudo-analog mapped value is represented more clearly in the bar graph off to the right of each channel’s circular visualizer. The upper threshold is constantly creeping downwards and the lower threshold is constantly creeping upwards until they get the Min ΔμV away from one another. This ensures that the overall system never creates an upper/lower flex range that is too big to influence with a muscle flex.

### Options

The drop-downs of the widget are designed to allow you to tweak the various parameters of this relationship. There are 4 dropdowns used to control certain parameters:

**Smooth**: This is the size of the window. If we set this value at the smallest setting of 0.01 seconds (ie., lowering the smooth value), our data will be very jittery but responsive. Alternatively, if we increase the smooth and set our window to 2.0 seconds, the output will be very smooth but much less responsive.

**μV Limit**: This is a cutoff point for an allowable μV value in any individual data block. Any μV values above this number will be chopped off and set to this upper μV limit. This is to prevent erratic blips in the data from substantially distorting the average. Sometimes dropped packets and rapid body movements can create large spikes that don’t correlate to muscle activity. This helps account for those issues.

**Creep**: This value indicates how quickly the upper μV threshold creeps downward and how quickly the lower limit creeps upward. Notice that by adjusting this value, the upper threshold and lower threshold rings will approach each other more quickly. We generally recommend this to be slow. If this is too fast and we wait too long between muscle activations, the upper threshold will have crept closer to the lower threshold and the system will be hypersensitive.

**Min ΔμV**: This value sets the minimum voltage range between the upper threshold and the lower threshold. The upper threshold and lower threshold cannot get any closer than this. By making this value bigger, you will have to flex harder to go from 0 to 100% flex, after the thresholds have crept as close as they will get to one another (aka Min ΔμV).

## EMG Joystick

This widget enables you to control a joystick using EMG data. You can use up to 4 channels of EMG to have full control of each axis. Each channel is mapped to an axis direction: **+x, -x, +y, -y**. You can change which channel controls which direction using the dropdown menus at the top of the widget.

![EMG Joystick Screenshot](../../assets/TutorialImages/EMG_joystick.png)

The joystick indicator moves in the direction of the activated EMG channels. This visualization should be used in combination with the EMG settings to find your ideal EMG joystick setup.

### EMG Settings

At the top of the EMG joystick widget there is a settings tab which opens up a tunable set of parameters to adjust the joystick sensitivity. A full description of the parameters can be found in the **[NeuroFly toolkit documentation](../OpenBCISoftware/NeuroFly_Toolkit.md)**.

![EMG Settings Screenshot](../../assets/TutorialImages/EMG_settings.png)

## Networking

The networking widget allows the streaming of data to other apps. Keep scrolling for an explanation of the four protocols: Serial, UDP, OSC, and LSL. To see how it can be used with our different apps, check out our [Software page](../SoftwareLanding.md).

With the networking widget, you can send Time Series, FFT, EMG, EMG Joystick, Band Power, Focus, Accel/Aux, Marker, and Pulse data. The Accel/Aux option allows you to send Accelerometer, Analog Read, or Digital Read data.

A protocol is a set of rules for how two programs exchange data. Here is a quick overview of the four options:

| Protocol | What it is | Typical use |
| --- | --- | --- |
| [UDP](#udp) | Fast network messages between programs, on the same computer or on your local network | Python scripts and other custom apps |
| [LSL](#lsl) | Lab Streaming Layer, a system for recording and syncing data from several devices | MATLAB, LabRecorder, Python, OpenViBE |
| [OSC](#osc) | Open Sound Control, a protocol made for music and media apps | Max/MSP, Pure Data, Resolume |
| [Serial](#serial) | Data sent over a USB cable to a device | Arduino |

To test your connection, see [Testing Your Connection](#testing-your-connection).

:::important
Make sure to have the corresponding widget open, depending on the data type you would like to stream. **Full details of all possible outputs can be found at the [GUI Networking Guide](https://docs.google.com/document/d/e/2PACX-1vR_4DXPTh1nuiOwWKwIZN3NkGP3kRwpP4Hu6fQmy3jRAOaydOuEI1jket6V4V6PG4yIG15H1N7oFfdV/pub).**
:::

### Serial

:::note
Arduino isn't ideal for advanced digital signal processing on raw time series data, so we don't recommend using raw time series data for serial output. If you're using an Arduino, we suggest working with BandPower data instead for better performance.
:::

Able to stream one data type. The data is sent sequentially, bit by bit, in consecutive packets. Serial is the main networking protocol that can be used when using OpenBCI with Arduino.

**Baud Rate**: The rate of data transfer in bits per second. This should correspond with the chosen baud rate for the receiving application.

**Port**: The port of the receiving device. For Arduino, for example, this will likely be a "USB modem" with a serial number attached.

### UDP

User Datagram Protocol (UDP) is used primarily for establishing low-latency and loss-tolerating connections between applications, on the same computer or over a network. The UDP protocol allows for up to three different data sets to be sent to three different applications.

Each stream has its own **IP** address and **Port**. The IP is the address of the computer that receives the data (`127.0.0.1` means "this same computer"), and the port is the "door" the receiving program listens on. The default values are shown below:

![Networking widget set to UDP, with the default IP and port for each stream](../../assets/SoftwareImages/OpenBCISoftware/GUI_Networking_UDP.png)

Your receiving program must listen on the same IP and port that you set in the widget. To send data to another computer, enter that computer's IP address. To quickly test a UDP stream, run [`udp_receive.py`](https://github.com/OpenBCI/OpenBCI_GUI/blob/master/Networking-Test-Kit/UDP/udp_receive.py) from the Networking Test Kit. It listens on `127.0.0.1:12345` by default.

Start the UDP stream and the data stream in the GUI first, then run the script. If it works, you will see many messages like this one (shortened here):

```
{"type":"timeSeriesRaw","data":[[24.37,24.10,23.82,...],[29.99,22.12,14.99,...],...]}
```

This example uses `TimeSeriesRaw`: each inner list has the samples of one channel. Other data types use the same structure, but the content of `data` changes. See the [GUI Networking Guide](https://docs.google.com/document/d/e/2PACX-1vR_4DXPTh1nuiOwWKwIZN3NkGP3kRwpP4Hu6fQmy3jRAOaydOuEI1jket6V4V6PG4yIG15H1N7oFfdV/pub) for the details of each type.

After about 10 seconds, the script stops and shows a summary:

```
Samples == 251
Duration == 10
Avg Sampling Rate == 25.1
```

Here, `Samples` is the number of **messages** received, not the number of EEG samples. Each message can have several samples per channel, so `Avg Sampling Rate` is lower than your board's sampling rate.

### LSL

Lab Streaming Layer is a system for synchronizing streaming data for live analysis or recording. LSL is a good way to send your OpenBCI stream to applications that can record or manipulate the data, such as [Matlab](../../Software/CompatibleThirdPartySoftware/01-Matlab.md).

FFT data can now be sent over LSL, starting with [GUI v.4.1.5-beta.3.](https://github.com/OpenBCI/OpenBCI_GUI/releases)

As of GUI v5.0.5, the `# Chan` textfield has been removed. As an example, here's a screenshot streaming 3 data types to Python:

![gui windows override high dpi scaling](../../assets/SoftwareImages/OpenBCISoftware/gui_lslStreaming_Example.png)

You can find the [example Python script here in the GUI Networking Test Kit](https://github.com/OpenBCI/OpenBCI_GUI/tree/master/Networking-Test-Kit). Note: You will need to do `pip install pylsl` if the dependency is not already installed.

### OSC

Open Sound Control is a protocol for networking sound synthesizers, computers, and other multimedia devices for purposes such as musical performance or show control. OSC's advantages include interoperability, accuracy, flexibility, and enhanced organization and documentation.

OSC works with MaxMSP, PureData, and Resolume.

### Testing Your Connection

The **[Networking Test Kit](https://github.com/OpenBCI/OpenBCI_GUI/tree/master/Networking-Test-Kit)** in the OpenBCI GUI repository has small scripts that send and receive data over each protocol. Use them to find out whether a problem is in the GUI, in your receiving program, or in the network:

- If a **receive** script gets data from the GUI, the GUI is working, and the problem is probably in your other program or its settings.
- If your program gets data from a **send** script but not from the GUI, check your Networking widget settings.

| Folder | What's inside |
| --- | --- |
| [UDP](https://github.com/OpenBCI/OpenBCI_GUI/tree/master/Networking-Test-Kit/UDP) | Python scripts to send and receive UDP data, including markers for the [Marker widget](#marker) |
| [LSL](https://github.com/OpenBCI/OpenBCI_GUI/tree/master/Networking-Test-Kit/LSL) | Python scripts to read LSL streams from the GUI, a MATLAB test script, and BrainFlow-to-LSL examples. See the [LSL guide](../CompatibleThirdPartySoftware/04-LSL.md). |
| [OSC](https://github.com/OpenBCI/OpenBCI_GUI/tree/master/Networking-Test-Kit/OSC) | Python scripts to send and receive OSC messages, and Pure Data examples |
| [Serial](https://github.com/OpenBCI/OpenBCI_GUI/tree/master/Networking-Test-Kit/Serial) | An Arduino example sketch and serial port tests |
| [BrainFlow](https://github.com/OpenBCI/OpenBCI_GUI/tree/master/Networking-Test-Kit/BrainFlow) | Python scripts for the GUI's [BrainFlow Streamer](01-OpenBCI_GUI.md#brainflow-streaming-board-feature) |

See the [kit's README](https://github.com/OpenBCI/OpenBCI_GUI/tree/master/Networking-Test-Kit) for installation and the arguments of each script.

## Marker

![marker widget image](../../assets/SoftwareImages/OpenBCISoftware/GUI_6.0.0_MarkerWidget.png)

The marker widget allows users to insert event markers into their data stream while recording in the OpenBCI GUI. These markers are useful for tracking specific events or experimental triggers during EEG, EMG, or ECG data collection.

### How to Add Markers

There are three ways to insert a marker into the data stream:

1. **UI Buttons:** Click one of the marker buttons within the GUI to insert a marker manually. You can adjust the vertical scale inside the widget to increase or decrease the number of available marker buttons.
2. **Keyboard Shortcuts:** Use the following predefined keyboard shortcuts to add markers quickly:

   | Key       | Marker Number |
   | --------- | ------------- |
   | Z         | 1             |
   | X         | 2             |
   | C         | 3             |
   | V         | 4             |
   | Shift + Z | 5             |
   | Shift + X | 6             |
   | Shift + C | 7             |
   | Shift + V | 8             |

3. **UDP Input:** The GUI can receive markers from an external program over a network using UDP (User Datagram Protocol). This allows markers to be inserted remotely from another application.

### Using UDP to Send Markers

The GUI listens for **single float values** sent over UDP.

- The UDP receiver listens for data on the specified IP address and port. These can be adjusted using the **Receive IP** and **Receive Port** fields inside the Marker Widget. The defaults are IP `127.0.0.1` and port `12350`.
- When an external application sends a single float value, the GUI records that value as a marker.
- Updating the IP address or port in the GUI will automatically restart the UDP listener.

Here is an **[example Python script in the GUI Networking Test Kit](https://github.com/OpenBCI/OpenBCI_GUI/blob/master/Networking-Test-Kit/UDP/udp_send_marker.py)** that sends markers over UDP to the OpenBCI GUI. It uses the same defaults (`127.0.0.1`, port `12350`), so it works without changing any settings.

### Viewing and Accessing Markers

Markers that you add through any method (UI buttons, keyboard shortcuts, or UDP) are both:

1. **Displayed in real-time** on the Marker Widget as vertical lines scaled to their marker values.

2. **Saved in the recording files** when you record data in the GUI. You will find a dedicated "Marker Channel" column in both the **GUI CSV file** (`OpenBCI-RAW-yyyy-MM-dd-hh-mm-ss.txt`) and **BrainFlow CSV file**. As a reminder these files are, by default, stored in `[USER]/Documents/OpenBCI_GUI/Recordings` on all operating systems.

## Cyton Signal Widget

Use this widget to check the signal quality of attached electrodes. There are two modes for this widget: Impedance and Live. You will find a description of each mode below along with screenshots. _For now, a placeholder image of the headplot with default electrode positions is displayed on the right side of this widget. We will be updating this in the next major version of the GUI._

![Cyton Signal Widget starting view](../../assets/SoftwareImages/OpenBCISoftware/GUIv5.0.9_CytonSignal_ImpedanceMode_NoData.png)

### Impedance Mode

Use this mode to check the status of each pin/electrode using an injected current. This method is quite reliable and the most accurate method of checking signal quality.

Please be patient when sending commands and pressing buttons while in this mode. The Cyton needs a few milliseconds to reconfigure the board between checking channels. After checking the signal quality, the Cyton board may reset to the default board settings. You may also choose to do this manually by pressing the "Reset Channels" button found in the top right of this widget.

We recommend using this widget and mode before starting a recording session. **Also, note that this data will not be recorded to a file, though you may see some data in the Time Series widget.** In the future, we would like to save this data to a separate file for those advanced users who may wish to analyze it further.

![Cyton Signal Widget Impedance ](../../assets/SoftwareImages/OpenBCISoftware/GUIv5.0.9_CytonSignal_ImpedanceMode_IsCheckingWithNoPinsAttached.png)

In the above screenshot, take note of the injected current in the Time Series widget on channel 3. Also, you can see that the baseline values for all channels are around 5000 kOhms with no electrodes attached or touching a user. Many users should simply opt to use the "Check All Channels" button to automatically check signals on all channels. You can adjust the "Interval" at the top of the widget using a dropdown menu.

:::info
The impedance check mode injects 31.5Hz noise into an individual channel, and we can only check one at a time due to the noise this creates on other nearby channels. This is the only way to get reliable measurements using this method. It is not advised to check impedance using injected current on more than one channel.
:::

### Live Mode

Use this mode to check the status of all channels at once while streaming data. This information is also displayed on each channel in the Time Series Widget. Though, it can be helpful to view all of this data together in a table to make comparisons.

![Cyton Signal Widget Live Mode with Data](../../assets/SoftwareImages/OpenBCISoftware/GUIv5.0.9_CytonSignal_LiveMode_LiveDataNoPinsConnected.png)

'Railed' indication in the GUI just means your signal amplitude is exceeding the maximum value for the scale you are using. Generally, this indicates that an electrode may not be making direct contact with skin. If it is already touching, you could try lowering the gain on that channel via the Hardware Settings feature.

## Ganglion Signal Check

Use this mode to check the status of each pin/electrode using an injected current. This method is quite reliable and the most accurate method of checking signal quality. Please be patient while this widget cycles through checking each channel one by one.

We recommend using this widget and mode before starting a recording session. **Please note that this data will not be recorded to a file, though you may see some data in the Time Series widget.** You may also see values of zero in the accelerometer widget, this is normal during impedance testing with Ganglion. In the future, we would like to save this data to a separate file for those advanced users who may wish to analyze it further.

:::info
In the picture below, you will see an example of some acceptable impedance values using the [Headband Kit](https://shop.openbci.com/products/openbci-eeg-headband-kit) with the [Ganglion channels set to EEG mode](../../AddOns/Headwear/03-Headband_Tutorial.md#hardware). The circle off the to left of each channel will show either green, yellow, or red. Green and yellow values are acceptable, though green is better.
:::

![Ganglion Signal Widget Live Mode with Data](../../assets/SoftwareImages/OpenBCISoftware/GUI_5.1.1_GanglionSignalCheckWidget_WidgetOnly.png)

## Playback Widget

This Widget only appears when in playback mode. It allows you to select a different playback without having to “Stop System”. There is a button in the top right of the Widget that allows you to select any OpenBCI playback file (`.txt`). Selecting other types of files may cause an error.

## Pulse Widget

This widget will only show for Cyton in Live mode. It uses the Analog Read mode to get data from the pin marked D11 on the Cyton. Using this data, the widget will calculate the Beats per minute (BPM) and the Interbeat Interval (IBI). When using the Networking widget, this data type will send BPM, Raw Signal, and IBI.

---

## Custom Widget

This tutorial shows you how to create custom widgets for the [OpenBCI GUI](https://github.com/OpenBCI/OpenBCI_GUI). In just a few easy steps, you can have your mini-applications added to the dropdown menus of the OpenBCI GUI for running specialized applications in real-time. These widgets can tap directly into the main data structure of the OpenBCI GUI, so you can experiment with brain waves and other biodata right in the GUI.

#### Helpful Background Skills

- Knowledge of [Processing](https://processing.org/) or Java-based programming
- Experience with [running the OpenBCI GUI from the Processing IDE](../../Software/OpenBCISoftware/01-OpenBCI_GUI.md#running-the-openbci-gui-from-the-processing-ide)
- [Developer Setup using Visual Studio Code or Processing](https://github.com/OpenBCI/OpenBCI_GUI/wiki/Developer-Setup)
- Alternatively, you can edit using [Atom with Processing packages](https://atom.io)

### Step 1 - Duplicate the W_template.pde file & rename

The [W_template.pde](https://github.com/OpenBCI/OpenBCI_GUI/blob/master/OpenBCI_GUI/W_Template.pde) file is designed to serve as a simple starting point for creating your widgets. You'll want to start by duplicating this file and renaming it to something like `W_MyNewWidget.pde`, where "MyNewWidget" is something relevant to the purpose of your new widget! Try to adhere to the naming convention and put `W_` in front to make sure that all of your widgets end up next to one another in your project directory.

_You need to remember to rename the class to make sure that it is unique and not the same class as W_template.pde._ The first uncommented line of your file should read:

```

class W_MyNewWidget extends Widget {

```

### Step 2 - Add your new widget to the widgetManager.pde file

Before adding any fancy code that grabs ahold of local data structures, make sure you add your new widget to the [widgetManager.pde](https://github.com/OpenBCI/OpenBCI_GUI/blob/master/OpenBCI_GUI/WidgetManager.pde) file. By doing this, you make sure your new widget is added to the dropdown menu of each widget. This is helpful because now you can see what you are doing as you add graphics to your widget as you continue to develop it.

Follow the protocol instantiating your widget globally by adding it here:

```

// MAKE YOUR WIDGET GLOBALLY
W_timeSeries w_timeSeries;
W_fft w_fft;
W_Networking w_networking;
W_BandPower w_bandPower;
W_Accelerometer w_accelerometer;
W_CytonImpedance w_cytonImpedance;
W_GanglionImpedance w_ganglionImpedance;
W_HeadPlot w_headPlot;
W_template w_template1;
W_emg w_emg;
W_PulseSensor w_pulsesensor;
W_AnalogRead w_analogRead;
W_DigitalRead w_digitalRead;
W_playback w_playback;
W_Spectrogram w_spectrogram;
W_PacketLoss w_packetLoss;
W_Focus w_focus;
W_MyNewWidget w_myNewWidget;

```

Then, make sure to "setup" your widget and add it to the array of all widgets by mimicking the setup code lines

```

  ...

  w_networking = new W_networking(_this);
  w_networking.setTitle("Networking");
  addWidget(w_networking, w);

  w_myNewWidget = new W_myNewWidget(_this);
  w_myNewWidget.setTitle("My New Widget");
  addWidget(w_myNewWidget, w);

  w_bandPower = new W_BandPower(_this);
  w_bandPower.setTitle("Band Power");
  addWidget(w_bandPower, w);

  ...

```

### Step 3 - Add dropdowns to control your widget, if needed

**Note:** Before you can compile the GUI, you'll need to rename the global functions at the bottom of your W_myNewWidget.pde file so that they are different from the global functions at the bottom of W_template.pde. While running the GUI, these functions are automatically activated when the corresponding dropdown is activated in the nav of your widget. Make sure that string (ex: "Dropdown1") in the `addDropdown()` function of the constructor is the same string as the name of your corresponding global function at the bottom of your .pde file. The index of the menu item selected is what is passed into the function (ie "int n").

```

//These functions need to be global! These functions are activated when an item from the corresponding dropdown is selected

void Dropdown1(int n){
  println("Item " + (n+1) + " selected from Dropdown 1");
  if(n==0){
    //do this
  } else if(n==1){
    //do this instead
  }

  closeAllDropdowns(); // do this at the end of all widget-activated functions to ensure proper widget interactivity ... we want to make sure a click makes the menu close
}

void Dropdown2(int n){
  println("Item " + (n+1) + " selected from Dropdown 2");
  closeAllDropdowns();
}

void Dropdown3(int n){
  println("Item " + (n+1) + " selected from Dropdown 3");
  closeAllDropdowns();
}

```

Run the GUI, and make sure you can see your new widget in the widget dropdown menu in the upper left corner of all widgets. If you don't see it, make sure you did the above steps properly.

### Step 4 - Design your custom widget

Explore how the existing widgets are accessing data structures internal to the GUI, and see if you can make something cool!

**Some cool things to know:**

- Every widget has `x, y, w, h` variables that correspond to the left edge of the widget (horizontal pixel location), the top edge of the widget (vertical pixel location), the # of pixels wide, and the # of pixels tall, respectively. These variables update automatically when the screen is resized or when the widgets are cycled through the layout containers. When adding graphics to your widget, do everything based on these variables to ensure responsiveness.
- Aside from setting up your widget in the widgetManager.pde file, all of your code can live inside of the W_myNewWidget.pde file (if done correctly).
- To see how to access global data structures like FFT data and Time Series data, check out how the [other widgets](https://github.com/OpenBCI/OpenBCI_GUI/tree/master/OpenBCI_GUI) are accessing data in their `update()` functions
- One way that we add features such as dropdowns and radio buttons to our widgets is the [ControlP5 Library](https://github.com/sojamo/controlp5). This library has been modified extensively from the original to improve functionality in the GUI.
- To learn more about how widgets work, look at the [widget.pde](https://github.com/OpenBCI/OpenBCI_GUI/blob/master/OpenBCI_GUI/Widget.pde) file. That said, I don't recommend changing anything!

### Step 5 - Add any dropdown settings to SessionSettings.pde

As of GUI v4, the app attempts to auto-save and auto-load user settings. Otherwise, users would need to reconfigure the GUI every time! So, if you use dropdowns in your new widget, you need to include those settings in SoftwareSettings.pde in save() and load().

There are a few details at the top of SessionSettings.pde that should be helpful. Just follow the style that is already in place to save and load from [JSON](https://en.wikipedia.org/wiki/JSON). Skim through the code in save() or load(), you will see settings from some of your favorite widgets. Use this as your example!

### Step 6 - Widget Testing

**Debugging:**
If you've added any `println()` or `verbosePrint()` in your widget, you can use the Console Log feature to see these messages, or just look at the console in your favorite IDE.

**Screen Resized:**
Some objects may need to be resized or re-positioned when the user changes the GUI screen size. This is why the widget class has the `screenResized()` method. Something not displaying right after the GUI is resized? This is where you need to add code. Typically, object x, y, width, and height are declared when the widget is instantiated, and again in `screenResized()` using relative positioning.

**Settings:**
To test that everything is working, you should see the data in a settings JSON file for each data mode in the `Documents/OpenBCI_GUI/Settings/` folder. JSON files can be viewed as text. Confirm that your new JSON object and data are being written to file. Finally, confirm that the settings work properly when configuring the widget, saving, and loading.

**GUI Crash:**
One of the most common ways to crash the GUI with a new widget is drawing `null` data, or some other error related to `draw()`. Another common crash is an `Exception`, which will print to the console of Atom, VSCode, or Processing IDE.

### Step 7 - Share your custom widget with the world!

If you make a functional widget that you think others could benefit from, please share it with the world by submitting a pull request to the [OpenBCI_GUI repo](https://github.com/OpenBCI/OpenBCI_GUI)!
