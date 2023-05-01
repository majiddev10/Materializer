import React from "react";
import Header from "../Components/Header";
import FooterBar from "../Components/FooterBar";
import "../Styles/userGuide.css";

function UserGuide() {
    return (
        <>
            <Header activePage="user-guide"/>
            <div className="body-fheader page-header-block">
                <h1 className="ml sm:ml-[20px]">User Guide</h1>
            </div>
            <div className="ug-container">
                <div className="inner-container">
                    <div>
                        <div className="ug-list-box">
                            <div className="ug-list-num"><div>1</div></div>
                            <h2 className="text-2xl md:text-3xl leading-tight font-bold">Heading</h2>
                        </div>
                        <p className="mb-6 md:text-lg leading-loose col-gary ml-[40px] text-justify">
                            Lorem ipsum dolor sit amet consectetur adipisicing elit. Maiores, provident. Facere, pariatur repellendus! Recusandae sapiente atque explicabo corporis ad est doloremque, eum nemo adipisci laudantium minus provident necessitatibus amet excepturi, temporibus accusamus et. Maxime quam eveniet deserunt. Qui officiis, repellat tenetur deleniti, modi nemo accusantium inventore eos, itaque nam aspernatur! Deleniti assumenda neque aliquam, excepturi eos incidunt dolorum! Optio illum assumenda doloribus porro sunt, odio rerum expedita molestiae quod? Cupiditate, accusantium quis, esse ducimus dignissimos ipsum pariatur modi eligendi nihil dicta quos expedita perferendis cumque laborum in architecto fuga iste similique harum voluptates sed. Saepe veritatis perspiciatis maiores harum magni id dolorum nesciunt illo, veniam doloribus iusto mollitia, non incidunt at quibusdam deleniti enim vero nobis? Explicabo harum dignissimos commodi blanditiis corrupti accusamus, iusto odit ex cum saepe illum cumque iste vitae iure quam et laboriosam consectetur. Quis obcaecati provident, itaque ad minima vitae molestias fugiat quae natus. Ad, voluptatum?
                        </p>
                    </div>
                </div>
                <div className="inner-container">
                    <div>
                        <div className="ug-list-box">
                            <div className="ug-list-num"><div>2</div></div>
                            <h2 className="text-2xl md:text-3xl leading-tight font-bold">Heading 2</h2>
                        </div>
                        <p className="mb-6 md:text-lg leading-loose col-gary ml-[40px] text-justify">
                            Lorem ipsum dolor sit amet consectetur adipisicing elit. Architecto, adipisci consequuntur est iusto eveniet ratione natus iure aspernatur! Consequuntur quibusdam dicta odit explicabo perspiciatis ex accusantium distinctio pariatur porro optio!
                        </p>
                    </div>
                </div>
                <div className="inner-container">
                    <div>
                        <div className="ug-list-box">
                            <div className="ug-list-num"><div>3</div></div>
                            <h2 className="text-2xl md:text-3xl leading-tight font-bold">Heading 3</h2>
                        </div>
                        <p className="mb-6 md:text-lg leading-loose col-gary ml-[40px] text-justify">
                            Lorem ipsum dolor sit amet consectetur adipisicing elit. Maiores, provident. Facere, pariatur repellendus! Recusandae sapiente atque explicabo corporis ad est doloremque, eum nemo adipisci laudantium minus provident necessitatibus amet excepturi, temporibus accusamus et. Maxime quam eveniet deserunt. Qui officiis, repellat tenetur deleniti, modi nemo accusantium inventore eos, itaque nam aspernatur! Deleniti assumenda neque aliquam, excepturi eos incidunt dolorum! Optio illum assumenda doloribus porro sunt, odio rerum expedita molestiae quod? Cupiditate, accusantium quis, esse ducimus dignissimos ipsum pariatur modi eligendi nihil dicta quos expedita perferendis cumque laborum in architecto fuga iste similique harum voluptates sed. Saepe veritatis perspiciatis maiores harum magni id dolorum nesciunt illo, veniam doloribus iusto mollitia, non incidunt at quibusdam deleniti enim vero nobis? Explicabo harum dignissimos commodi blanditiis corrupti accusamus, iusto odit ex cum saepe illum cumque iste vitae iure quam et laboriosam consectetur. Quis obcaecati provident, itaque ad minima vitae molestias fugiat quae natus. Ad, voluptatum?
                        </p>
                    </div>
                </div>
                <div className="inner-container">
                    <div>
                        <div className="ug-list-box">
                            <div className="ug-list-num"><div>4</div></div>
                            <h2 className="text-2xl md:text-3xl leading-tight font-bold">Heading 4</h2>
                        </div>
                        <p className="mb-6 md:text-lg leading-loose col-gary ml-[40px] text-justify">
                            Lorem ipsum dolor sit amet consectetur adipisicing elit. Maiores, provident. Facere, pariatur repellendus! Recusandae sapiente atque explicabo corporis ad est doloremque, eum nemo adipisci laudantium minus provident necessitatibus amet excepturi, temporibus accusamus et. Maxime quam eveniet deserunt. Qui officiis, repellat tenetur deleniti, modi nemo accusantium inventore eos, itaque nam aspernatur! Deleniti assumenda neque aliquam, excepturi eos incidunt dolorum! Optio illum assumenda doloribus porro sunt, odio rerum expedita molestiae quod? Cupiditate, accusantium quis, esse ducimus dignissimos ipsum pariatur modi eligendi nihil dicta quos expedita perferendis cumque laborum in architecto fuga iste similique harum voluptates sed. Saepe veritatis perspiciatis maiores harum magni id dolorum nesciunt illo, veniam doloribus iusto mollitia, non incidunt at quibusdam deleniti enim vero nobis? Explicabo harum dignissimos commodi blanditiis corrupti accusamus, iusto odit ex cum saepe illum cumque iste vitae iure quam et laboriosam consectetur. Quis obcaecati provident, itaque ad minima vitae molestias fugiat quae natus. Ad, voluptatum?
                        </p>
                    </div>
                </div>
            </div>   
            <FooterBar/> 
        </>
    );
}

export default UserGuide;