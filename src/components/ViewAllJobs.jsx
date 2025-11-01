import React from "react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";

const ViewAllJobs = () => {
  const { t } = useTranslation();
  return (
    <div>
      <section className="m-auto max-w-lg my-10 px-6">
        <Link
          to="/jobs"
          className="block bg-black text-white text-center py-4 px-6 rounded-xl hover:bg-gray-700"
        >
          {t("viewAll")}
        </Link>
      </section>
    </div>
  );
};

export default ViewAllJobs;
