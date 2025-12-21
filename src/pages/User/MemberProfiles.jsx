import SavedProfileCard from "@components/BackendCalc/Card_Profile";
import HeroHeading from "@components/Hero/HeroHeading";
import Layout from "@components/Layout/Layout";
import { supabase } from "@db/supabaseClient";
import "@styles/main.css";
import { useEffect, useState } from "react";

const MemberProfiles = () => {
  const [members, setMembers] = useState([]);

  useEffect(() => {
    const fetchApprovedProfiles = async () => {
      const { data, error } = await supabase
        .from("user_admin_view")
        .select("*")
        .eq("profile_status", "approved");

      if (error) console.error("Failed to fetch profiles:", error);
      else setMembers(data);
    };

    fetchApprovedProfiles();
  }, []);

  return (
    <Layout
      title="Member Profiles"
      description="Product Owner in Test, Member Profiles"
      keywords={[
        "Quality Assurance",
        "Product Owner in Test",
        "Quality Control",
      ]}
      image={`${import.meta.env.BASE_URL}/images/global/Seo_pot.png`}
    >
      <div className="body__outline">
        <HeroHeading
          colorClass=""
          heading="Member Profiles"
          description={
            <>
              Sort and filter by Name, Role - User, Member, Leader, Admin, Date
              joined, Country, No. of years in IT
            </>
          }
        />

        <section className="member-grid">
          {members.map((profile) => (
            <div className="member-card public" key={profile.user_id}>
              <SavedProfileCard profile={profile} />
            </div>
          ))}
        </section>
      </div>
    </Layout>
  );
};

export default MemberProfiles;
