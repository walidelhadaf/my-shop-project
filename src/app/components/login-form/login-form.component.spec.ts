import { ComponentFixture, TestBed } from '@angular/core/testing';
import { LoginFormComponent } from './login-form.component';
import { FormsModule } from '@angular/forms';

describe('LoginFormComponent', () => {
  let component: LoginFormComponent;
  let fixture: ComponentFixture<LoginFormComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LoginFormComponent, FormsModule],
    }).compileComponents();

    fixture = TestBed.createComponent(LoginFormComponent);
    component = fixture.componentInstance;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should emit submit event with credentials when form is submitted', () => {
    spyOn(component.submit, 'emit');
    component.username = 'testuser';
    component.password = 'testpass';

    fixture.detectChanges();

    const form = fixture.nativeElement.querySelector('form');
    form.dispatchEvent(new Event('ngSubmit'));

    expect(component.submit.emit).toHaveBeenCalledWith({
      username: 'testuser',
      password: 'testpass',
    });
  });

  it('should validate form fields', () => {
    fixture.detectChanges();

    const form = fixture.nativeElement.querySelector('form');
    const usernameInput = fixture.nativeElement.querySelector('input[name="username"]') as HTMLInputElement;
    const passwordInput = fixture.nativeElement.querySelector('input[name="password"]') as HTMLInputElement;

    expect(usernameInput.required).toBeTruthy();
    expect(passwordInput.required).toBeTruthy();
    expect(passwordInput.type).toBe('password');
  });

  it('should display error message when error is provided', () => {
    component.error = 'Invalid credentials';
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.textContent).toContain('Invalid credentials');
  });

  it('should disable submit button when loading', () => {
    component.loading = true;
    fixture.detectChanges();

    const button = fixture.nativeElement.querySelector('button[type="submit"]') as HTMLButtonElement;
    expect(button.disabled).toBeTruthy();
  });
});

