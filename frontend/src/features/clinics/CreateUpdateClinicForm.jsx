import { useForm, useFieldArray } from "react-hook-form";
import { useState, useRef } from "react";
import { useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import "./AddClinicForm.css";
import useCreateClinic from "./useCreateClinic";
import useUpdateClinic from "./useUpdateClinic";
import Button from "../../ui/Button";
import { uploadClinicImages } from "../../services/apiClinics";

// Must match the origin your backend actually serves static files from
// (see ImagesSection.jsx's imgUrl helper — keep these in sync, or better,
// move this into a shared util both files import).
const CLINIC_IMAGES_URL = "http://localhost:8000/img/clinics";

function clinicImageUrl(filename) {
  return filename ? `${CLINIC_IMAGES_URL}/${filename}` : null;
}

const SPECIALIZATIONS = [
  { value: "Cardiology", label: "أمراض القلب" },
  { value: "Pediatrics", label: "طب الأطفال" },
  { value: "Ophthalmology", label: "الرمد (طب العيون)" },
  { value: "Orthopedics", label: "جراحة العظام" },
  { value: "Dermatology", label: "الجلدية والتجميل" },
  { value: "Neurology", label: "الأعصاب" },
  { value: "Gynecology", label: "النساء والتوليد" },
  { value: "GeneralSurgery", label: "الجراحة العامة" },
  { value: "InternalMedicine", label: "الباطنة والأمراض الداخلية" },
  { value: "ENT", label: "أنف وأذن وحنجرة" },
  { value: "Dentistry", label: "طب الأسنان" },
  { value: "Psychiatry", label: "الطب النفسي" },
  { value: "Urology", label: "المسالك البولية" },
  { value: "Gastroenterology", label: "الجهاز الهضمي والكبد" },
  { value: "Endocrinology", label: "الغدد الصماء والسكري" },
  { value: "Oncology", label: "الأورام" },
  { value: "Rheumatology", label: "الروماتيزم والمفاصل" },
  { value: "Nephrology", label: "الكلى وضغط الدم" },
  { value: "PlasticSurgery", label: "جراحة التجميل والحروق" },
  { value: "Radiology", label: "الأشعة والتصوير الطبي" },
  { value: "PhysicalTherapy", label: "العلاج الطبيعي وإعادة التأهيل" },
  { value: "Nutrition", label: "التغذية العلاجية" },
];

/* ── Reusable image picker ── */
function ImagePicker({ label, preview, onChange }) {
  const inputRef = useRef(null);
  return (
    <div className="img-picker" onClick={() => inputRef.current?.click()}>
      {preview ? (
        <>
          <img src={preview} alt={label} className="img-preview" />
          <div className="img-overlay">✏ تغيير</div>
        </>
      ) : (
        <div className="img-placeholder">
          <span className="img-plus">+</span>
          <span className="img-label-text">{label}</span>
        </div>
      )}
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        style={{ display: "none" }}
        onChange={onChange}
      />
    </div>
  );
}

function CreateUpdateClinicForm({ clinicToEdit = {}, onCloseModal }) {
  const { createOneClinic, isCreating } = useCreateClinic();
  const { updateClinic, isUpdating } = useUpdateClinic();
  const queryClient = useQueryClient();

  const { _id: clinicId, ...editValues } = clinicToEdit;
  const isEditing = Boolean(clinicId);
  const isWorking = isCreating || isUpdating;

  /* ── Image state ── */
  const [coverFile, setCoverFile] = useState(null);
  const [coverPreview, setCoverPreview] = useState(
    clinicImageUrl(clinicToEdit?.imageCover),
  );
  const [galleryFiles, setGalleryFiles] = useState([null, null, null]);
  const [galleryPreviews, setGalleryPreviews] = useState(
    [0, 1, 2].map((i) => clinicImageUrl(clinicToEdit?.images?.[i])),
  );
  const [isUploadingImages, setIsUploadingImages] = useState(false);

  /* ── React Hook Form ── */
  const {
    register,
    reset,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm({
    defaultValues: isEditing
      ? {
          ...editValues,
          imageCover: undefined,
          images: undefined,
          clinicAddress: {
            address: editValues?.clinicAddress?.address || "",
            description: editValues?.clinicAddress?.description || "",
            coordinates: editValues?.clinicAddress?.coordinates || ["", ""],
          },
          phone: editValues?.phone?.map((p) => ({ value: p })) || [
            { value: "" },
          ],
          workingDays: editValues?.workingDays || [],
          workingHours: editValues?.workingHours || { from: "", to: "" },
        }
      : {
          phone: [{ value: "" }],
          clinicAddress: {
            address: "",
            description: "",
            coordinates: ["", ""],
          },
          workingDays: [],
          workingHours: { from: "", to: "" },
        },
  });

  const { fields, append, remove } = useFieldArray({ control, name: "phone" });
  /* ── Image handlers ── */
  function handleCoverChange(e) {
    const file = e.target.files[0];
    if (!file) return;
    setCoverFile(file);
    setCoverPreview(URL.createObjectURL(file));
  }

  function handleGalleryChange(index, e) {
    const file = e.target.files[0];
    if (!file) return;
    setGalleryFiles((prev) => {
      const u = [...prev];
      u[index] = file;
      return u;
    });
    setGalleryPreviews((prev) => {
      const u = [...prev];
      u[index] = URL.createObjectURL(file);
      return u;
    });
  }

  async function handleImageUpload() {
    if (!clinicId) {
      toast.error("احفظ بيانات العيادة أولاً قبل رفع الصور");
      return;
    }
    if (!coverFile && !galleryFiles.some(Boolean)) {
      toast.error("اختر صورة واحدة على الأقل");
      return;
    }
    setIsUploadingImages(true);
    try {
      // The backend wraps the clinic in { status, data }, same as getClinic/getMyClinic —
      // unwrap it here, since uploadClinicImages (unlike those) returns the raw envelope.
      const response = await uploadClinicImages(clinicId, {
        imageCover: coverFile || undefined,
        images: galleryFiles.filter(Boolean),
      });
      const updatedClinic = response?.data;
      toast.success("تم رفع الصور بنجاح ✅");
      queryClient.invalidateQueries({ queryKey: ["my-clinic"] });
      queryClient.invalidateQueries({ queryKey: ["clinics"] });
      setCoverFile(null);
      setGalleryFiles([null, null, null]);
      // Swap the local blob preview for the real, persisted server URL so the
      // preview doesn't disappear once the blob URL is revoked (e.g. after navigating away and back).
      if (updatedClinic?.imageCover) {
        setCoverPreview(clinicImageUrl(updatedClinic.imageCover));
      }
      if (updatedClinic?.images) {
        setGalleryPreviews(
          [0, 1, 2].map((i) => clinicImageUrl(updatedClinic.images[i])),
        );
      }
    } catch (err) {
      toast.error(err.message || "فشل رفع الصور");
    } finally {
      setIsUploadingImages(false);
    }
  }

  /* ── Form submit ── */
  function onSubmit(data) {
    // imageCover / images are handled separately via handleImageUpload,
    // so they must never be part of the create/update payload.
    const { imageCover, images, ...rest } = data;

    const formattedData = {
      ...rest,
      phone: data.phone.map((p) => p.value),
      clinicAddress: {
        type: "Point",
        address: data.clinicAddress.address,
        description: data.clinicAddress.description,
        coordinates: data.clinicAddress.coordinates.map(Number),
      },
    };

    if (isEditing) {
      updateClinic(
        { clinicId, updatedData: formattedData },
        {
          onSuccess: () => {
            reset();
            onCloseModal?.();
          },
        },
      );
    } else {
      createOneClinic(formattedData, { onSuccess: () => reset() });
    }
  }

  return (
    <form className="clinic-form" onSubmit={handleSubmit(onSubmit)}>
      {/* ══════════ Row 1: Info + Location ══════════ */}
      <div className="form-grid">
        {/* ── Left: Clinic Info ── */}
        <div className="form-column">
          <div className="section-title">
            <h3>🏥 معلومات العيادة</h3>
          </div>

          <div className="form-group">
            <label>اسم العيادة</label>
            <input
              type="text"
              placeholder="مثال: مركز رعاية القلب"
              {...register("name", { required: "اسم العيادة مطلوب" })}
            />
            {errors.name && <span>⚠ {errors.name.message}</span>}
          </div>

          <div className="row">
            <div className="form-group">
              <label>التخصص</label>
              <select {...register("specialization")}>
                <option value="">اختر التخصص...</option>
                {SPECIALIZATIONS.map((s) => (
                  <option key={s.value} value={s.value}>
                    {s.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label>رسوم الكشف (ج.م)</label>
              <input
                type="number"
                placeholder="400"
                {...register("consultationFee")}
              />
            </div>
          </div>

          <div className="form-group">
            <label>نبذة عن العيادة</label>
            <textarea
              rows="4"
              placeholder="اكتب وصفاً مختصراً عن العيادة وخدماتها..."
              {...register("bio")}
            />
          </div>

          <div className="status-box">
            <div>
              <h4>⚡ حالة العيادة</h4>
              <p>إظهار العيادة في نتائج البحث</p>
            </div>
            <label className="switch">
              <input type="checkbox" {...register("isAvailable")} />
              <span className="slider"></span>
            </label>
          </div>
        </div>

        {/* ── Right: Location & Contact ── */}
        <div className="form-column">
          <div className="section-title">
            <h3>📍 موقع العيادة</h3>
          </div>

          <div className="form-group">
            <label>العنوان بالتفصيل</label>
            <input
              type="text"
              placeholder="مثال: 22 مدينة نصر، القاهرة"
              {...register("clinicAddress.address")}
            />
          </div>

          <div className="form-group">
            <label>أقرب علامة مميزة</label>
            <input
              type="text"
              placeholder="مثال: بالقرب من سيتي ستارز"
              {...register("clinicAddress.description")}
            />
          </div>

          <div className="row">
            <div className="form-group">
              <label>خط العرض (Latitude)</label>
              <input
                type="text"
                placeholder="30.0131"
                {...register("clinicAddress.coordinates.0")}
              />
            </div>
            <div className="form-group">
              <label>خط الطول (Longitude)</label>
              <input
                type="text"
                placeholder="31.2089"
                {...register("clinicAddress.coordinates.1")}
              />
            </div>
          </div>

          <div className="section-title" style={{ marginTop: "0.4rem" }}>
            <h3>📞 أرقام التواصل</h3>
          </div>

          <div className="form-group">
            <label>أرقام الهاتف</label>
            <div className="phone-list">
              {fields.map((field, index) => (
                <div key={field.id} className="phone-input">
                  <input
                    type="text"
                    placeholder="+20123456789"
                    {...register(`phone.${index}.value`)}
                  />
                  {fields.length > 1 && (
                    <button
                      type="button"
                      className="remove-btn"
                      onClick={() => remove(index)}
                    >
                      حذف
                    </button>
                  )}
                </div>
              ))}
            </div>
            <button
              type="button"
              className="add-phone-btn"
              onClick={() => append({ value: "" })}
            >
              + إضافة رقم آخر
            </button>
          </div>
        </div>
      </div>

      {/* ══════════ Row 2: Images ══════════ */}
      <div className="images-section">
        <div className="images-section-header">
          <div className="images-section-icon">🖼</div>
          <div>
            <h3>صور العيادة</h3>
            <p>
              صورة الغلاف + ثلاث صور داخلية — اضغط على أي إطار لاختيار الصورة
            </p>
          </div>
        </div>

        <div className="images-grid">
          <div className="img-slot img-slot--cover">
            <span className="img-slot-label">صورة الغلاف</span>
            <ImagePicker
              label="اختر صورة الغلاف"
              preview={coverPreview}
              onChange={handleCoverChange}
            />
          </div>
          <div className="img-slot-group">
            <span className="img-slot-label">صور العيادة (3 صور)</span>
            <div className="gallery-row">
              {[0, 1, 2].map((i) => (
                <ImagePicker
                  key={i}
                  label={`صورة ${i + 1}`}
                  preview={galleryPreviews[i]}
                  onChange={(e) => handleGalleryChange(i, e)}
                />
              ))}
            </div>
          </div>
        </div>

        <div className="images-upload-action">
          <button
            type="button"
            className="upload-images-btn"
            onClick={handleImageUpload}
            disabled={isUploadingImages}
          >
            {isUploadingImages ? "⏳ جاري الرفع..." : "☁ رفع الصور"}
          </button>
          <span className="upload-hint">
            {isEditing
              ? "الصور ترفع بشكل منفصل — اختر الصور ثم اضغط «رفع الصور»"
              : "احفظ بيانات العيادة أولاً، ثم ارفع الصور"}
          </span>
        </div>
      </div>

      {/* ══════════ Action Bar ══════════ */}
      <div className="actions">
        <Button variation="secondary" onClick={onCloseModal} type="button">
          إلغاء
        </Button>
        <Button disabled={isWorking} type="submit">
          {isEditing ? "💾 حفظ التعديلات" : "✅ إضافة العيادة"}
        </Button>
      </div>
    </form>
  );
}

export default CreateUpdateClinicForm;
