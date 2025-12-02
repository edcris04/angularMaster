import {Component, computed, EventEmitter, input, Input, output, Output, signal} from '@angular/core';
import {DUMMY_USERS} from "../app/dummy-user";
import {User} from "./user.model";
import {CardComponent} from "../app/shared/card/card.component";
const  randomIndex = Math.floor(Math.random() * DUMMY_USERS.length);
// type User = {
//   id: string,
//   name: string,
//   avatar: string,
// }
// interface User {
//   id: string,
//   name: string,
//   avatar: string,
// }

@Component({
  selector: 'app-user',
  standalone: true,
  templateUrl: './user.component.html',
  imports: [
    CardComponent
  ],
  styleUrl: './user.component.css'
})
export class UserComponent {
  @Input({required:true}) user!:User;
  @Input({required:true}) selected!:boolean ;
  @Output() select=new EventEmitter();


   get imagePath() { return 'assets/users/'+ this.user.avatar; }



  onSelectUser(){
     this.select.emit(this.user.id);
  }

}
