Instructions for adding an event to the autumn semester:
1) Open the the /events-page/resources/events-data.ts file.
2) In the array named "eventsData", add an object of type Event. (This type is defined in the "Event" interface).
3) The events don't need to be in a specific order, they are going to be sorted anyway.
4) Be sure to instantiate the date with the following string format 'YYYY/MM/DD'.
5) To add an image path to the Event objet, make sure that you import the image first. Example: import logo from './logo.png'.

Instruction for changing the semester's featured event
1) Open the the /events-page/resources/events-data.ts file.
2) In the array named "eventsData", edit the first "Event" object (index 0).
3) Be sure to instantiate the date with the following string format 'YYYY/MM/DD'.
4) To add an image path to the Event objet, make sure that you import the image first. Example: import logo from './logo.png'.
5) The image has to be in a square shape to fit the component style.


NOTE: For the winter semester, some implementation modifications will have to be done.
