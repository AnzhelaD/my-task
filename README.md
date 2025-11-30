# Task Manager application
This project is a Task Manager application built with Angular(19.2.16), NgRx, and Nebular UI.
It allows you to manage tasks and users in a structured way, with state stored in NgRx Store and persisted in LocalStorage.

Users can be created and deleted, and each task can be assigned to a user.
Tasks support different states (in queue, in progress, done), and the system ensures that a user cannot have more than one task in progress at the same time.

The application uses Nebular components for a clean and responsive interface, with tab navigation separating tasks and users.



## Development server

- Run `ng serve` for a dev server. Navigate to `http://localhost:4200/`. The application will automatically reload if you change any of the source files.


## Build

- Run `ng build` to build the project. The build artifacts will be stored in the `dist/` directory.


## Running with docker compose

- Run application `docker compose up`
- Run application in background `docker compose up -d`

## Further help

To get more help on the Angular CLI use `ng help` or go check out the [Angular CLI Overview and Command Reference](https://angular.io/cli) page.
