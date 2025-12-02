import { Component } from '@angular/core';
import {HeaderComponet} from "./header.componet";
import {UserComponent} from "../user/user.component";
import {DUMMY_USERS} from "./dummy-user";
import {TasksComponent} from "../tasks/tasks.component";
import {NgFor, NgIf} from "@angular/common";

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [HeaderComponet, UserComponent, TasksComponent, NgFor, NgIf],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent {
  users= DUMMY_USERS;
  selectedUserId?:string

  get selectedUser(){
    return this.users.find((user)=> user.id=== this.selectedUserId)!;
  }

  onSelectUser(id:string){
  this.selectedUserId = id;
  }
}
