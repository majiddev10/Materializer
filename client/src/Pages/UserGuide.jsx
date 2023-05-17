import React from "react";
import Header from "../Components/Header";
import FooterBar from "../Components/FooterBar";
import "../Styles/userGuide.css";

function UserGuide() {
    return (
        <>
            <Header activePage="user-guide" />
            <div className="body-fheader page-header-block">
                <h1 className="ml sm:ml-[20px]">User Guide</h1>
            </div>
            <div className="ug-container">
                <div className="inner-container">
                    <div>
                        <div className="ug-list-box">
                            <div className="ug-list-num"><div>1</div></div>
                            <h2 className="text-2xl md:text-3xl leading-tight font-bold">Login or Signup</h2>
                        </div>
                        <p className="mb-6 md:text-lg leading-loose col-gary ml-[40px] text-justify">
                            The first step to get started on our website is to create your own profile. If you already have an account, simply click on the "Login" button. Enter your credentials, including your unique username and password, and proceed to login. Once your credentials are verified, you will be successfully logged in to your account, gaining access to all the features and functionalities our website offers.
                        </p>
                        <p className="mb-6 md:text-lg leading-loose col-gary ml-[40px] text-justify">
                            If you don't have an account yet, no worries! Click on the "Signup" button to begin the registration process. Fill in the required details, such as your chosen unique username, email address, and a strong password for added security. Make sure to choose a password that includes a combination of uppercase and lowercase letters, numbers, and special characters to enhance the strength of your account.
                        </p>
                        <p className="mb-6 md:text-lg leading-loose col-gary ml-[40px] text-justify">
                            After providing the necessary information, click on the "Signup" button to complete the process. You will then receive a verification email to the provided email address. Follow the instructions in the email to verify your account and activate it.
                        </p>
                        <p className="mb-6 md:text-lg leading-loose col-gary ml-[40px] text-justify">
                            Once your account is successfully created and verified, you can proceed to log in by entering your credentials in the designated fields. Upon successful login, you will gain access to all the features and benefits our website has to offer.
                        </p>
                        <p className="mb-6 md:text-lg leading-loose col-gary ml-[40px] text-justify">
                            Remember to keep your login credentials secure and refrain from sharing them with anyone else. In case you encounter any issues during the login or signup process, don't hesitate to reach out to our support team for assistance. We're here to help you have the best user experience on our website.
                        </p>
                        <div className="inner-container md:text-lg leading-loose col-gary ml-[40px] text-justify">
                            <div>
                                <div className="ug-list-box">
                                    <div className="ug-list-num"><div>1</div></div>
                                    <h2 className="text-2xl md:text-3xl leading-tight font-bold">Profile Updation (OPTIONAL)</h2>
                                </div>
                                <p className="mb-6 md:text-lg leading-loose col-gary ml-[40px] text-justify">
                                    On the Profile page, you have the option to update your profile information. If you would like to make changes to your profile, such as your profile picture, first name, last name, email address, or address, follow these simple steps:
                                </p>
                                <ol className="list-decimal list-inside mb-6 md:text-lg leading-loose col-gary ml-[40px] text-justify">
                                    <li>Go to the Profile page after logging into your account</li>
                                    <li>Look for the relevant sections, such as Profile Picture, Personal Information, or Contact Details.</li>
                                    <li>Make the desired changes to your profile data.</li>
                                    <li>Review the changes to ensure accuracy.</li>
                                    <li>Click on the "Update" button to save your updated profile information.</li>
                                </ol>
                            </div>
                        </div>
                        <div className="inner-container md:text-lg leading-loose col-gary ml-[40px] text-justify">
                            <div>
                                <div className="ug-list-box">
                                    <div className="ug-list-num"><div>2</div></div>
                                    <h2 className="text-2xl md:text-3xl leading-tight font-bold">Delete Account (OPTIONAL)</h2>
                                </div>
                                <p className="mb-6 md:text-lg leading-loose col-gary ml-[40px] text-justify">
                                    To delete your account and remove all user data, follow these simple steps:
                                </p>
                                <ol className="list-decimal list-inside mb-6 md:text-lg leading-loose col-gary ml-[40px] text-justify">
                                    <li>Visit the Profile page after logging into your account.</li>
                                    <li>Locate the "Delete Account" button.</li>
                                    <li>Click on the "Delete Account" button.</li>
                                    <li>Confirm your decision when prompted.</li>
                                    <li>Wait for the account deletion process to complete.</li>
                                    <li>Receive a confirmation message stating that your account has been successfully deleted, </li>
                                </ol>
                            </div>
                        </div>
                        <div className="inner-container md:text-lg leading-loose col-gary ml-[40px] text-justify">
                            <div>
                                <div className="ug-list-box">
                                    <div className="ug-list-num"><div>3</div></div>
                                    <h2 className="text-2xl md:text-3xl leading-tight font-bold">Password Recovery (OPTIONAL)</h2>
                                </div>
                                <p className="mb-6 md:text-lg leading-loose col-gary ml-[40px] text-justify">
                                    If you forget your password, follow these simple steps to recover it:
                                </p>
                                <ol className="list-decimal list-inside mb-6 md:text-lg leading-loose col-gary ml-[40px] text-justify">
                                    <li>On the login page, Enter your username or email and locate the "Forgot Password" link</li>
                                    <li>Click on the "Forgot Password" link.</li>
                                    <li>Check your email inbox associated with your account. You will receive an email containing a One-Time Password (OTP).</li>
                                    <li>Access your email and find the email with the OTP. Note that it may take a few moments for the email to arrive, so please be patient.</li>
                                    <li>On the password recovery page, enter the OTP you received in the designated field.</li>
                                    <li>After entering the OTP, click on the "Verify" or "Submit" button.</li>
                                    <li>If the OTP verification is successful, you will be directed to a page where you can reset your password.</li>
                                    <li>Create a new password for your account. Make sure to choose a strong and secure password, combining uppercase and lowercase letters, numbers, and special characters.</li>
                                    <li>Once you have set your new password, click on the "Reset" or "Save" button to confirm the password reset.</li>
                                    <li>You will receive a confirmation message indicating that your password has been successfully reset.</li>
                                    <li>Now, you can use your newly reset password to log in to your account again.</li>
                                </ol>
                            </div>
                        </div>
                    </div>
                </div>

                {/* <div className="inner-container">
                    <div>
                        <div className="ug-list-box">
                            <div className="ug-list-num"><div>5</div></div>
                            <h2 className="text-2xl md:text-3xl leading-tight font-bold">Create Project</h2>
                        </div>
                        <p className="mb-6 md:text-lg leading-loose col-gary ml-[40px] text-justify">
                            Lorem ipsum dolor sit amet consectetur adipisicing elit. Maiores, provident. Facere, pariatur repellendus! Recusandae sapiente atque explicabo corporis ad est doloremque, eum nemo adipisci laudantium minus provident necessitatibus amet excepturi, temporibus accusamus et. Maxime quam eveniet deserunt. Qui officiis, repellat tenetur deleniti, modi nemo accusantium inventore eos, itaque nam aspernatur! Deleniti assumenda neque aliquam, excepturi eos incidunt dolorum! Optio illum assumenda doloribus porro sunt, odio rerum expedita molestiae quod? Cupiditate, accusantium quis, esse ducimus dignissimos ipsum pariatur modi eligendi nihil dicta quos expedita perferendis cumque laborum in architecto fuga iste similique harum voluptates sed. Saepe veritatis perspiciatis maiores harum magni id dolorum nesciunt illo, veniam doloribus iusto mollitia, non incidunt at quibusdam deleniti enim vero nobis? Explicabo harum dignissimos commodi blanditiis corrupti accusamus, iusto odit ex cum saepe illum cumque iste vitae iure quam et laboriosam consectetur. Quis obcaecati provident, itaque ad minima vitae molestias fugiat quae natus. Ad, voluptatum?
                        </p>
                    </div>
                </div> */}
            </div>
            <FooterBar />
        </>
    );
}

export default UserGuide;