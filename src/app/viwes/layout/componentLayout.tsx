import React from 'react';
import Header from "@/src/app/viwes/layout/include/header";
import Footer from "@/src/app/viwes/layout/include/footer";
import {IntroProvider} from "@/src/app/IntroProvider";
import Loading from "@/src/app/loading";

function ComponentLayout({children,}: { children: React.ReactNode; }) {
    return (
        <div>

            <IntroProvider>

                <Header/>
                <Loading />

                {children}
                <Footer/>

            </IntroProvider>

        </div>
    );
}

export default ComponentLayout;