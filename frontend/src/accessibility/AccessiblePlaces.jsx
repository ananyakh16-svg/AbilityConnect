import { useEffect, useState } from "react";
import {
    Search,
    MapPin,
    Phone,
    Globe,
    Accessibility,
    Filter,
    ChevronDown,
    X,
} from "lucide-react";

import api from "../api/api";
import "./AccessiblePlaces.css";

function AccessiblePlaces() {
    const [places, setPlaces] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const [search, setSearch] = useState("");
    const [district, setDistrict] = useState("");
    const [category, setCategory] = useState("");
    const [showFilters, setShowFilters] = useState(false);

    const [filters, setFilters] = useState({
        speech: false,
        occupational: false,
        physiotherapy: false,
        audiology: false,
        psychology: false,
        special_education: false,
        behaviour: false,
        developmental: false,
        pmr: false,
        prosthetics: false,
        autism: false,
        wheelchair: false,
        parking: false,
        restroom: false,
        elevator: false,
        braille: false,
        hearing: false,
    });

    const districts = [
        "Thiruvananthapuram",
        "Kollam",
        "Pathanamthitta",
        "Alappuzha",
        "Kottayam",
        "Idukki",
        "Ernakulam",
        "Thrissur",
        "Palakkad",
        "Malappuram",
        "Kozhikode",
        "Wayanad",
        "Kannur",
        "Kasaragod",
    ];

    const categories = [
        {
            value: "multidisciplinary",
            label: "Multidisciplinary Rehabilitation",
        },
        {
            value: "speech",
            label: "Speech & Language Therapy",
        },
        {
            value: "occupational",
            label: "Occupational Therapy",
        },
        {
            value: "physiotherapy",
            label: "Physiotherapy",
        },
        {
            value: "audiology",
            label: "Audiology & Hearing",
        },
        {
            value: "psychology",
            label: "Clinical Psychology",
        },
        {
            value: "special_education",
            label: "Special Education",
        },
        {
            value: "behaviour",
            label: "Behaviour Therapy",
        },
        {
            value: "developmental",
            label: "Developmental Therapy",
        },
        {
            value: "pmr",
            label: "Physical Medicine & Rehabilitation",
        },
        {
            value: "prosthetics",
            label: "Prosthetics & Orthotics",
        },
        {
            value: "autism",
            label: "Autism & Neurodevelopmental Services",
        },
    ];

    const fetchPlaces = async () => {
        setLoading(true);
        setError("");

        try {
            const params = new URLSearchParams();

            if (search.trim()) {
                params.append("search", search.trim());
            }

            if (district) {
                params.append("district", district);
            }

            if (category) {
                params.append("category", category);
            }

            Object.entries(filters).forEach(([key, value]) => {
                if (value) {
                    params.append(key, "true");
                }
            });

            const queryString = params.toString();

            const url = queryString
                ? `/accessibility/?${queryString}`
                : "/accessibility/";

            const response = await api.get(url);

            setPlaces(response.data);
        } catch (err) {
            console.error("Error loading accessible places:", err);
            setError("Unable to load accessible services.");
            setPlaces([]);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchPlaces();
    }, []);

    const handleSearch = (event) => {
        event.preventDefault();
        fetchPlaces();
    };

    const handleFilterChange = (name) => {
        setFilters((previous) => ({
            ...previous,
            [name]: !previous[name],
        }));
    };

    const clearFilters = () => {
        setSearch("");
        setDistrict("");
        setCategory("");

        setFilters({
            speech: false,
            occupational: false,
            physiotherapy: false,
            audiology: false,
            psychology: false,
            special_education: false,
            behaviour: false,
            developmental: false,
            pmr: false,
            prosthetics: false,
            autism: false,
            wheelchair: false,
            parking: false,
            restroom: false,
            elevator: false,
            braille: false,
            hearing: false,
        });

        setTimeout(() => {
            fetchPlaces();
        }, 0);
    };

    const serviceLabels = {
        speech_therapy: "Speech Therapy",
        occupational_therapy: "Occupational Therapy",
        physiotherapy: "Physiotherapy",
        audiology: "Audiology",
        clinical_psychology: "Clinical Psychology",
        special_education: "Special Education",
        behaviour_therapy: "Behaviour Therapy",
        developmental_therapy: "Developmental Therapy",
        physical_medicine_rehabilitation:
            "Physical Medicine & Rehabilitation",
        prosthetics_orthotics: "Prosthetics & Orthotics",
        autism_support: "Autism Support",
    };

    const getServices = (place) => {
        return Object.entries(serviceLabels)
            .filter(([field]) => place[field])
            .map(([, label]) => label);
    };

    const getAccessibilityFeatures = (place) => {
        const features = [];

        if (place.wheelchair_access) {
            features.push("Wheelchair Access");
        }

        if (place.accessible_parking) {
            features.push("Accessible Parking");
        }

        if (place.accessible_restroom) {
            features.push("Accessible Restroom");
        }

        if (place.elevator) {
            features.push("Elevator");
        }

        if (place.braille_support) {
            features.push("Braille Support");
        }

        if (place.hearing_support) {
            features.push("Hearing Support");
        }

        return features;
    };

    const activeFilterCount =
        Object.values(filters).filter(Boolean).length +
        (district ? 1 : 0) +
        (category ? 1 : 0);

    return (
        <div className="accessible-page">
            <div className="accessible-header">
                <div>
                    <h1>Accessible Services Finder</h1>

                    <p>
                        Find rehabilitation centres, therapy services
                        and disability support near you.
                    </p>
                </div>
            </div>

            <form
                className="accessible-search"
                onSubmit={handleSearch}
            >
                <Search size={21} />

                <input
                    type="text"
                    value={search}
                    onChange={(event) =>
                        setSearch(event.target.value)
                    }
                    placeholder="Search centres, services or locations..."
                />

                {search && (
                    <button
                        type="button"
                        className="clear-search"
                        onClick={() => setSearch("")}
                    >
                        <X size={18} />
                    </button>
                )}

                <button
                    type="submit"
                    className="search-button"
                >
                    Search
                </button>
            </form>

            <div className="filter-bar">
                <div className="filter-select">
                    <MapPin size={18} />

                    <select
                        value={district}
                        onChange={(event) =>
                            setDistrict(event.target.value)
                        }
                    >
                        <option value="">All Kerala</option>

                        {districts.map((item) => (
                            <option key={item} value={item}>
                                {item}
                            </option>
                        ))}
                    </select>

                    <ChevronDown size={16} />
                </div>

                <div className="filter-select">
                    <Filter size={18} />

                    <select
                        value={category}
                        onChange={(event) =>
                            setCategory(event.target.value)
                        }
                    >
                        <option value="">All Services</option>

                        {categories.map((item) => (
                            <option
                                key={item.value}
                                value={item.value}
                            >
                                {item.label}
                            </option>
                        ))}
                    </select>

                    <ChevronDown size={16} />
                </div>

                <button
                    type="button"
                    className="advanced-filter-btn"
                    onClick={() =>
                        setShowFilters((previous) => !previous)
                    }
                >
                    <Accessibility size={18} />

                    Accessibility

                    {activeFilterCount > 0 && (
                        <span>{activeFilterCount}</span>
                    )}
                </button>

                {activeFilterCount > 0 && (
                    <button
                        type="button"
                        className="clear-filter-btn"
                        onClick={clearFilters}
                    >
                        Clear Filters
                    </button>
                )}
            </div>

            {showFilters && (
                <div className="advanced-filters">
                    <div>
                        <h3>Services</h3>

                        <div className="checkbox-grid">
                            <label>
                                <input
                                    type="checkbox"
                                    checked={filters.speech}
                                    onChange={() =>
                                        handleFilterChange("speech")
                                    }
                                />
                                Speech Therapy
                            </label>

                            <label>
                                <input
                                    type="checkbox"
                                    checked={filters.occupational}
                                    onChange={() =>
                                        handleFilterChange(
                                            "occupational"
                                        )
                                    }
                                />
                                Occupational Therapy
                            </label>

                            <label>
                                <input
                                    type="checkbox"
                                    checked={
                                        filters.physiotherapy
                                    }
                                    onChange={() =>
                                        handleFilterChange(
                                            "physiotherapy"
                                        )
                                    }
                                />
                                Physiotherapy
                            </label>

                            <label>
                                <input
                                    type="checkbox"
                                    checked={filters.audiology}
                                    onChange={() =>
                                        handleFilterChange(
                                            "audiology"
                                        )
                                    }
                                />
                                Audiology
                            </label>

                            <label>
                                <input
                                    type="checkbox"
                                    checked={filters.psychology}
                                    onChange={() =>
                                        handleFilterChange(
                                            "psychology"
                                        )
                                    }
                                />
                                Clinical Psychology
                            </label>

                            <label>
                                <input
                                    type="checkbox"
                                    checked={
                                        filters.special_education
                                    }
                                    onChange={() =>
                                        handleFilterChange(
                                            "special_education"
                                        )
                                    }
                                />
                                Special Education
                            </label>

                            <label>
                                <input
                                    type="checkbox"
                                    checked={filters.behaviour}
                                    onChange={() =>
                                        handleFilterChange(
                                            "behaviour"
                                        )
                                    }
                                />
                                Behaviour Therapy
                            </label>

                            <label>
                                <input
                                    type="checkbox"
                                    checked={
                                        filters.developmental
                                    }
                                    onChange={() =>
                                        handleFilterChange(
                                            "developmental"
                                        )
                                    }
                                />
                                Developmental Therapy
                            </label>

                            <label>
                                <input
                                    type="checkbox"
                                    checked={filters.pmr}
                                    onChange={() =>
                                        handleFilterChange("pmr")
                                    }
                                />
                                PMR
                            </label>

                            <label>
                                <input
                                    type="checkbox"
                                    checked={filters.prosthetics}
                                    onChange={() =>
                                        handleFilterChange(
                                            "prosthetics"
                                        )
                                    }
                                />
                                Prosthetics & Orthotics
                            </label>

                            <label>
                                <input
                                    type="checkbox"
                                    checked={filters.autism}
                                    onChange={() =>
                                        handleFilterChange("autism")
                                    }
                                />
                                Autism Support
                            </label>
                        </div>
                    </div>

                    <div>
                        <h3>Physical Accessibility</h3>

                        <div className="checkbox-grid">
                            <label>
                                <input
                                    type="checkbox"
                                    checked={filters.wheelchair}
                                    onChange={() =>
                                        handleFilterChange(
                                            "wheelchair"
                                        )
                                    }
                                />
                                Wheelchair Access
                            </label>

                            <label>
                                <input
                                    type="checkbox"
                                    checked={filters.parking}
                                    onChange={() =>
                                        handleFilterChange(
                                            "parking"
                                        )
                                    }
                                />
                                Accessible Parking
                            </label>

                            <label>
                                <input
                                    type="checkbox"
                                    checked={filters.restroom}
                                    onChange={() =>
                                        handleFilterChange(
                                            "restroom"
                                        )
                                    }
                                />
                                Accessible Restroom
                            </label>

                            <label>
                                <input
                                    type="checkbox"
                                    checked={filters.elevator}
                                    onChange={() =>
                                        handleFilterChange(
                                            "elevator"
                                        )
                                    }
                                />
                                Elevator
                            </label>

                            <label>
                                <input
                                    type="checkbox"
                                    checked={filters.braille}
                                    onChange={() =>
                                        handleFilterChange("braille")
                                    }
                                />
                                Braille Support
                            </label>

                            <label>
                                <input
                                    type="checkbox"
                                    checked={filters.hearing}
                                    onChange={() =>
                                        handleFilterChange(
                                            "hearing"
                                        )
                                    }
                                />
                                Hearing Support
                            </label>
                        </div>
                    </div>
                </div>
            )}

            <div className="results-header">
                <h2>Available Services</h2>

                {!loading && (
                    <span>
                        {places.length} result
                        {places.length !== 1 ? "s" : ""}
                    </span>
                )}
            </div>

            {loading && (
                <div className="accessible-state">
                    <div className="loading-spinner"></div>

                    <p>Finding accessible services...</p>
                </div>
            )}

            {!loading && error && (
                <div className="accessible-state error">
                    <h3>Something went wrong</h3>

                    <p>{error}</p>

                    <button
                        type="button"
                        onClick={fetchPlaces}
                    >
                        Try Again
                    </button>
                </div>
            )}

            {!loading &&
                !error &&
                places.length === 0 && (
                    <div className="accessible-state">
                        <Accessibility size={45} />

                        <h3>No services found</h3>

                        <p>
                            Try changing your search or filters.
                        </p>
                    </div>
                )}

            {!loading &&
                !error &&
                places.length > 0 && (
                    <div className="places-grid">
                        {places.map((place) => {
                            const services = getServices(place);
                            const accessibility =
                                getAccessibilityFeatures(place);

                            return (
                                <div
                                    className="place-card"
                                    key={place.id}
                                >
                                    <div className="place-card-top">
                                        <div className="place-icon">
                                            <Accessibility size={25} />
                                        </div>

                                        <span className="place-category">
                                            {place.category_display ||
                                                place.category}
                                        </span>
                                    </div>

                                    <h3>{place.name}</h3>

                                    {place.description && (
                                        <p className="place-description">
                                            {place.description}
                                        </p>
                                    )}

                                    <div className="place-info">
                                        <div>
                                            <MapPin size={17} />

                                            <span>
                                                {place.address}

                                                {place.city &&
                                                    `, ${place.city}`}
                                            </span>
                                        </div>

                                        {place.phone && (
                                            <div>
                                                <Phone size={17} />

                                                <span>
                                                    {place.phone}
                                                </span>
                                            </div>
                                        )}
                                    </div>

                                    {services.length > 0 && (
                                        <div className="place-services">
                                            <h4>Services</h4>

                                            <div className="tag-list">
                                                {services.map(
                                                    (service) => (
                                                        <span
                                                            key={service}
                                                        >
                                                            {service}
                                                        </span>
                                                    )
                                                )}
                                            </div>
                                        </div>
                                    )}

                                    {accessibility.length > 0 && (
                                        <div className="place-accessibility">
                                            <h4>
                                                Accessibility
                                            </h4>

                                            <div className="tag-list accessibility-tags">
                                                {accessibility.map(
                                                    (feature) => (
                                                        <span
                                                            key={feature}
                                                        >
                                                            ✓ {feature}
                                                        </span>
                                                    )
                                                )}
                                            </div>
                                        </div>
                                    )}

                                    <div className="place-actions">
                                        {place.phone && (
                                            <a
                                                href={`tel:${place.phone}`}
                                                className="place-action"
                                            >
                                                <Phone size={17} />
                                                Call
                                            </a>
                                        )}

                                        {place.website && (
                                            <a
                                                href={place.website}
                                                target="_blank"
                                                rel="noreferrer"
                                                className="place-action"
                                            >
                                                <Globe size={17} />
                                                Website
                                            </a>
                                        )}

                                        {place.latitude &&
                                            place.longitude && (
                                                <a
                                                    href={`https://www.google.com/maps/search/?api=1&query=${place.latitude},${place.longitude}`}
                                                    target="_blank"
                                                    rel="noreferrer"
                                                    className="place-action"
                                                >
                                                    <MapPin size={17} />
                                                    Map
                                                </a>
                                            )}
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                )}
        </div>
    );
}

export default AccessiblePlaces;