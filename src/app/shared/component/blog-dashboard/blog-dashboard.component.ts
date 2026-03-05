import { Component, OnInit } from '@angular/core';
import { BlogService } from '../../service/blog.service';
import { Iblog } from '../../models/blog';
import { SnackbarService } from '../../service/snackbar.service';

@Component({
  selector: 'app-blog-dashboard',
  templateUrl: './blog-dashboard.component.html',
  styleUrls: ['./blog-dashboard.component.scss']
})
export class BlogDashboardComponent implements OnInit {
  blogArr !: Iblog[]
  constructor(
    private _blogService: BlogService,
    private _snackBar: SnackbarService
  ) { }

  ngOnInit(): void {
    this.fetchAllBlogs()
    this.updateBlog()

  }

  trackById(index : number, blog : Iblog){
    return blog.id
  }

  fetchAllBlogs() {
    this._blogService.fetchAllBlogs()
      .subscribe({
        next: data => {
          this.blogArr = data
        },
        error: err => {
          console.log(err);
        }
      })
  }

  emitNewObj(blog: Iblog) {
    this.blogArr.push(blog)
    this._snackBar.openSnackBar(`The New Blog With Id ${blog.id} is Created Successfully.`)

  }

  onRemoveBlog(id: string) {
    let getIndex = this.blogArr.findIndex(b => b.id == id)
    this.blogArr.splice(getIndex, 1)
    this._snackBar.openSnackBar(`The Blog With Id ${id} is Removed Successfully.`)
  }

  updateBlog() {
    this._blogService.updateBlogObs$
      .subscribe({
        next: data => {
          let getIndex = this.blogArr.findIndex(b => b.id == data.id)
          this.blogArr[getIndex] = data
          this._snackBar.openSnackBar(`The Blog With Id ${data.id} is Updated Successfully.`)

        }
      })
  }

}
