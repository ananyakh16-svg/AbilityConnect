function FilterBar() {

    return (

        <div className="filter-bar">

            <select>

                <option>All Categories</option>
                <option>Physiotherapist</option>
                <option>Speech Therapist</option>
                <option>Caregiver</option>
                <option>Psychologist</option>

            </select>

            <select>

                <option>All Locations</option>
                <option>Thrissur</option>
                <option>Kochi</option>
                <option>Calicut</option>

            </select>

            <select>

                <option>Availability</option>
                <option>Available Today</option>
                <option>This Week</option>

            </select>

        </div>

    );

}

export default FilterBar;